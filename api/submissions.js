const common = {'Ad soyad':100, 'Telefon':35, 'E-posta adresiniz':254};
const additional = {
  iletisim: {'Konu':150, 'Mesajınız':3500},
  franchise: {'Meslek':120, 'Şehir':40, 'İlçe':80, 'Semt':150, 'Mülkiyet durumu':20,
    'İç alan (m²)':20, 'Dış alan (m²)':20, 'Yatırım bütçesi':160}
};
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end();
  const {kind, id, fields, acknowledged} = req.body || {};
  if (!Object.hasOwn(additional, kind) || acknowledged !== true || !fields ||
      !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(id)) return res.status(400).end();
  const data = {};
  for (const [name, max] of Object.entries({...common, ...additional[kind]})) {
    const value = fields[name];
    if (typeof value !== 'string' || !value.trim() || value.length > max) return res.status(400).end();
    data[name] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data['E-posta adresiniz'])) return res.status(400).end();
  if (kind === 'franchise' && (!['Kiralık','Kendime ait'].includes(data['Mülkiyet durumu']) ||
      !/^\d{1,3}(\.\d{3})*$/.test(data['Yatırım bütçesi']) ||
      !['İç alan (m²)','Dış alan (m²)'].every(k=>Number.isFinite(Number(data[k])) && Number(data[k])>=0))) return res.status(400).end();
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return res.status(503).end();
  const table = kind === 'iletisim' ? 'cacao_contact_submissions' : 'cacao_franchise_submissions';
  const {'Ad soyad':full_name, 'E-posta adresiniz':email, Telefon:phone, ...details} = data;
  try {
    const headers = {'Content-Type':'application/json', apikey:key, Prefer:'resolution=ignore-duplicates,return=minimal'};
    if (!key.startsWith('sb_secret_')) headers.Authorization = 'Bearer ' + key;
    const saved = await fetch(new URL(`/rest/v1/${table}?on_conflict=id`,url), {
      method:'POST',headers,signal:AbortSignal.timeout(10000),
      body:JSON.stringify({id,full_name,email,phone,details,notice_version:'2026-12-01'})
    });
    return res.status(saved.ok ? 204 : 502).end();
  } catch {
    return res.status(503).end();
  }
};
