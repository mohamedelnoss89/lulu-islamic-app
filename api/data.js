// ===== /api/data — مزامنة بيانات المحل السحابية =====
// نفس بيانات المحل (أصناف/مخزون/خزنة/مشتريات/حسابات/سجل) تتخزن في ريبو GitHub خاص
// عشان أي جهاز يسجل دخول بنفس الحساب يلاقي نفس البيانات بالظبط
// الصلاحية: token بيتصدر من /api/users عند الدخول (HMAC-SHA256 بالإيميل) — ولا يصح استخدامه لغير صاحب الحساب
const crypto = require('crypto');
const REPO = (process.env.USERS_DB_REPO || 'mohamedelnoss89/lulu-users-db');
const GH_TOKEN = process.env.GITHUB_TOKEN;

function tokenFor(email) {
  return crypto.createHmac('sha256', String(GH_TOKEN)).update('data::' + String(email).toLowerCase()).digest('hex');
}
// تنظيف الإيميل عشان يبقى اسم ملف آمن
function safeEmail(email) {
  return String(email || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '_').slice(0, 100) || 'unknown';
}
// تنظيف مفتاح الصورة (حروف/أرقام/_/- بس)
function safeKey(key) {
  return String(key || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80);
}

function ghHeaders(extra) {
  return Object.assign({
    'Authorization': 'Bearer ' + GH_TOKEN,
    'User-Agent': 'lulu-app-server',
    'Accept': 'application/vnd.github+json'
  }, extra || {});
}

// قراءة ملف — بترجع null لو مش موجود، وبتحول تلقائي لـ Git Blob API لو الملف أكبر من 1 ميجا
async function readFile(path) {
  const r = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + path, { headers: ghHeaders() });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('read-failed:' + r.status);
  const j = await r.json();
  if (j.content) {
    return { content: Buffer.from(j.content, 'base64').toString('utf8'), sha: j.sha, size: j.size };
  }
  // ملف كبير (المحتوى فاضي + sha موجود) → نجيبه من Git Blobs
  const b = await fetch('https://api.github.com/repos/' + REPO + '/git/blobs/' + j.sha, { headers: ghHeaders() });
  if (!b.ok) throw new Error('blob-read-failed:' + b.status);
  const bj = await b.json();
  return { content: Buffer.from(bj.content, 'base64').toString('utf8'), sha: j.sha, size: j.size };
}

// كتابة ملف مع إعادة المحاولة تلقائياً لو حصل تعارض (اتكتب من جهاز تاني في نفس اللحظة)
async function writeFile(path, str, message) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const existing = await readFile(path);
    const body = {
      message: message || 'data sync (automated)',
      content: Buffer.from(str, 'utf8').toString('base64')
    };
    if (existing && existing.sha) body.sha = existing.sha;
    const r = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + path, {
      method: 'PUT',
      headers: ghHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body)
    });
    if (r.ok) return true;
    if (r.status === 409) continue; // تعارض → نجرب تاني بعد ما نقرأ الـ sha الجديد
    throw new Error('write-failed:' + r.status);
  }
  throw new Error('write-conflict');
}

async function deleteFile(path, message) {
  const existing = await readFile(path);
  if (!existing) return true;
  const r = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + path, {
    method: 'DELETE',
    headers: ghHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ message: message || 'data sync delete (automated)', sha: existing.sha })
  });
  if (!r.ok) throw new Error('delete-failed:' + r.status);
  return true;
}

// قايمة صور الحساب (اسم الملف/المفتاح + sha + الحجم)
async function listImages(dir) {
  const r = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + dir, { headers: ghHeaders() });
  if (r.status === 404) return [];
  if (!r.ok) throw new Error('list-failed:' + r.status);
  const arr = await r.json();
  if (!Array.isArray(arr)) return [];
  return arr.filter(f => f.type === 'file' && f.name.endsWith('.json')).map(f => ({
    key: f.name.replace(/\.json$/, ''),
    sha: f.sha,
    size: f.size
  }));
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (!GH_TOKEN) { return res.status(500).json({ ok: false, error: 'not-configured' }); }
  if (req.method !== 'POST') { return res.status(405).json({ ok: false, error: 'method-not-allowed' }); }

  try {
    const body = typeof req.body === 'string' ? (function () { try { return JSON.parse(req.body); } catch (e) { return {}; } })() : (req.body || {});
    const action = body.action;
    const email = safeEmail(body.email);
    const dir = 'data/' + email;
    const dataFile = dir + '.json';

    // التحقق من الهوية: الـ token لازم يطابق HMAC الحساب المطلوب
    if (!body.email || !body.token || body.token !== tokenFor(body.email)) {
      return res.status(401).json({ ok: false, error: 'auth-failed' });
    }

    // ===== جلب البيانات =====
    if (action === 'pull') {
      const f = await readFile(dataFile);
      if (!f) return res.status(200).json({ ok: true, empty: true });
      let parsed;
      try { parsed = JSON.parse(f.content); } catch (e) { parsed = null; }
      if (!parsed || !parsed.data) return res.status(200).json({ ok: true, empty: true });
      return res.status(200).json({ ok: true, data: parsed.data, updated: parsed.updated || '' });
    }

    // ===== حفظ البيانات (آخر جهاز عدّل هو المحفوظ) =====
    if (action === 'push') {
      if (typeof body.data !== 'string' || !body.data) return res.status(400).json({ ok: false, error: 'missing-data' });
      if (body.data.length > 9 * 1024 * 1024) return res.status(413).json({ ok: false, error: 'too-large' });
      await writeFile(dataFile, JSON.stringify({ data: body.data, updated: body.updated || new Date().toISOString() }, null, 0), 'sync data ' + email);
      return res.status(200).json({ ok: true });
    }

    // ===== صور المنتجات =====
    if (action === 'img-list') {
      const images = await listImages(dir + '/img');
      return res.status(200).json({ ok: true, images });
    }

    if (action === 'img-get') {
      const key = safeKey(body.key);
      if (!key) return res.status(400).json({ ok: false, error: 'missing-key' });
      const f = await readFile(dir + '/img/' + key + '.json');
      if (!f) return res.status(200).json({ ok: true, empty: true });
      let parsed;
      try { parsed = JSON.parse(f.content); } catch (e) { parsed = null; }
      if (!parsed || !parsed.d) return res.status(200).json({ ok: true, empty: true });
      return res.status(200).json({ ok: true, dataUrl: parsed.d });
    }

    if (action === 'img-put') {
      const key = safeKey(body.key);
      if (!key || typeof body.dataUrl !== 'string' || !body.dataUrl.startsWith('data:image')) {
        return res.status(400).json({ ok: false, error: 'missing-fields' });
      }
      if (body.dataUrl.length > 4 * 1024 * 1024) return res.status(413).json({ ok: false, error: 'too-large' });
      await writeFile(dir + '/img/' + key + '.json', JSON.stringify({ d: body.dataUrl }, null, 0), 'sync image ' + email + '/' + key);
      return res.status(200).json({ ok: true });
    }

    if (action === 'img-del') {
      const key = safeKey(body.key);
      if (!key) return res.status(400).json({ ok: false, error: 'missing-key' });
      await deleteFile(dir + '/img/' + key + '.json');
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ ok: false, error: 'unknown-action' });
  } catch (e) {
    console.error('api/data error:', e && e.message);
    return res.status(500).json({ ok: false, error: 'server-error' });
  }
};
