// ===== /api/users — قاعدة حسابات المستخدمين السحابية =====
// بيخزن الحسابات في ريبو GitHub خاص (mohamedelnoss89/lulu-users-db)
// عشان نفس الحساب يقدر يسجل دخول من أي موبايل
// كلمة السر بتتوصل هنا متشفرة (SHA-256) من التطبيق — ومش بتتخزن أبداً كنص واضح
const crypto = require('crypto');
const REPO = (process.env.USERS_DB_REPO || 'mohamedelnoss89/lulu-users-db');
const GH_TOKEN = process.env.GITHUB_TOKEN;
const FILE = 'users.json';

// token المزامنة — بيتصدر عند الدخول/التسجيل وبيُستخدم في /api/data
// بيتولد بـ HMAC-SHA256 (مفتاحه توكن جيت هاب السري على السيرفر) — متوقف على الإيميل، ولا يصح لغير صاحب الحساب
function issueToken(email) {
  return crypto.createHmac('sha256', String(GH_TOKEN)).update('data::' + String(email).toLowerCase()).digest('hex');
}

async function ghHeaders(extra) {
  const h = Object.assign({
    'Authorization': 'Bearer ' + GH_TOKEN,
    'User-Agent': 'lulu-app-server',
    'Accept': 'application/vnd.github+json'
  }, extra || {});
  return h;
}

async function readUsers() {
  const r = await fetch('https://api.github.com/repos/' + REPO + '/contents/users.json', { headers: await ghHeaders() });
  if (!r.ok) throw new Error('db-read-failed:' + r.status);
  const data = await r.json();
  const content = Buffer.from(data.content || '', 'base64').toString('utf8');
  let parsed;
  try { parsed = JSON.parse(content); } catch (e) { parsed = { users: [] }; }
  return { users: Array.isArray(parsed.users) ? parsed.users : [], sha: data.sha };
}

async function writeUsers(users, sha) {
  const r = await fetch('https://api.github.com/repos/' + REPO + '/contents/users.json', {
    method: 'PUT',
    headers: await ghHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      message: 'users db update (automated)',
      content: Buffer.from(JSON.stringify({ users }, null, 0), 'utf8').toString('base64'),
      sha
    })
  });
  if (!r.ok) throw new Error('db-write-failed:' + r.status);
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (!GH_TOKEN) { return res.status(500).json({ ok: false, error: 'not-configured' }); }

  try {
    // فحص بسيط إن السيرفر شغال
    if (req.method === 'GET') {
      const { users } = await readUsers();
      return res.status(200).json({ ok: true, count: users.length });
    }
    if (req.method !== 'POST') {
      return res.status(405).json({ ok: false, error: 'method-not-allowed' });
    }

    const body = typeof req.body === 'string' ? (function(){ try { return JSON.parse(req.body); } catch (e) { return {}; } })() : (req.body || {});
    const action = body.action;
    const email = (body.email || '').trim().toLowerCase();

    if (action === 'register') {
      if (!body.name || !email || !body.pwHash) return res.status(400).json({ ok: false, error: 'missing-fields' });
      const { users, sha } = await readUsers();
      if (users.some(u => (u.email || '').toLowerCase() === email)) {
        return res.status(409).json({ ok: false, error: 'email-exists' });
      }
      users.push({
        name: body.name,
        email,
        pwHash: body.pwHash,
        phone: body.phone || '',
        createdAt: body.createdAt || new Date().toISOString()
      });
      await writeUsers(users, sha);
      return res.status(200).json({ ok: true, token: issueToken(email) });
    }

    if (action === 'login') {
      if (!email || !body.pwHash) return res.status(400).json({ ok: false, error: 'missing-fields' });
      const { users } = await readUsers();
      const u = users.find(x => (x.email || '').toLowerCase() === email);
      if (!u || !u.pwHash || u.pwHash !== body.pwHash) {
        return res.status(401).json({ ok: false, error: 'bad-credentials' });
      }
      return res.status(200).json({ ok: true, token: issueToken(email), user: { name: u.name, email: u.email, phone: u.phone || '', image: u.image || '' } });
    }

    if (action === 'login-google') {
      // الجيميل بيتحقق من جوجل نفسها في التطبيق قبل ما يوصل هنا
      if (!email) return res.status(400).json({ ok: false, error: 'missing-fields' });
      const { users, sha } = await readUsers();
      let u = users.find(x => (x.email || '').toLowerCase() === email);
      let changed = false;
      if (!u) {
        u = { name: body.name || email.split('@')[0], email, image: body.image || '', phone: body.phone || '', createdAt: new Date().toISOString() };
        users.push(u);
        changed = true;
      } else if (body.image && u.image !== body.image) {
        u.image = body.image;
        changed = true;
      }
      if (changed) await writeUsers(users, sha);
      return res.status(200).json({ ok: true, token: issueToken(email), user: { name: u.name, email: u.email, phone: u.phone || '', image: u.image || '' } });
    }

    return res.status(400).json({ ok: false, error: 'unknown-action' });
  } catch (e) {
    console.error('api/users error:', e && e.message);
    return res.status(500).json({ ok: false, error: 'server-error' });
  }
};
