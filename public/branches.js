(() => {
const branches = [
  {
    "slug": "samsun-carsamba",
    "city": "Samsun",
    "name": "Çarşamba",
    "x": 543.4,
    "y": 93.87,
    "address": "Çay, 108. Sk No:13/A-B, 55500 Çarşamba/Samsun"
  },
  {
    "slug": "samsun-bafra",
    "city": "Samsun",
    "name": "Bafra",
    "x": 504.49,
    "y": 70.29,
    "address": "İsmetpaşa, İshaklı Cd. No:4-8B, 55400 Bafra/Samsun"
  },
  {
    "slug": "bursa-ozluce",
    "city": "Bursa",
    "name": "Özlüce",
    "x": 168.63,
    "y": 153.52,
    "address": "29 Ekim Mahallesi, 401. Sokak No:6, Nilüfer/Bursa"
  },
  {
    "slug": "amasya",
    "city": "Amasya",
    "name": "Amasya Merkez",
    "x": 499.35,
    "y": 127.51,
    "address": "Hacılar Meydanı, Amasya Erzincan Yolu, 05100 Amasya Merkez/Amasya"
  },
  {
    "slug": "manisa-prime",
    "city": "Manisa",
    "name": "Prime AVM",
    "x": 95.86,
    "y": 253.21,
    "address": "Prime AVM, Uncubozköy, Mimar Sinan Blv., 45030 Yunusemre/Manisa"
  },
  {
    "slug": "samsun-atakum",
    "city": "Samsun",
    "name": "Atakum",
    "x": 520.01,
    "y": 82.98,
    "address": "Körfez, Atatürk Bl. 66 B, 55270 Atakum/Samsun"
  },
  {
    "slug": "izmir-bornova",
    "city": "İzmir",
    "name": "Bornova",
    "x": 86.82,
    "y": 262.73,
    "address": "Kazımdirik, Gediz Cd. No: 21/C, 35100 Bornova/İzmir"
  },
  {
    "slug": "kutahya",
    "city": "Kütahya",
    "name": "Kütahya Merkez",
    "x": 220.19,
    "y": 203.16,
    "address": "Servi, Merkez Sk. 27A, 43030 Kütahya Merkez/Kütahya"
  },
  {
    "slug": "istanbul-rams-garden",
    "city": "İstanbul",
    "name": "Rams Garden",
    "x": 167.05,
    "y": 104.91,
    "address": "Bahçelievler, Mehmet Akif Ersoy Cd. no:12/1, 34180 Bahçelievler/İstanbul"
  },
  {
    "slug": "sivas",
    "city": "Sivas",
    "name": "Sivas Merkez",
    "x": 557.96,
    "y": 183.87,
    "address": "Kızılırmak Mh. 30-29. Sk, Recep Tayyip Erdoğan Blv. No:3/A, 58070 Merkez/Sivas"
  }
];

const section = document.querySelector('#subeler');
if (!section) return;

// Labels sit beside the clustered coastal locations. Each leader ends at the branch coordinates.
const labels = {
  'samsun-carsamba': [594, 95, 'Çarşamba'],
  'samsun-bafra': [461, 42, 'Bafra'],
  'samsun-atakum': [555, 58, 'Atakum'],
  'bursa-ozluce': [123, 146, 'Bursa'],
  'amasya': [440, 148, 'Amasya'],
  'manisa-prime': [143, 245, 'Manisa'],
  'izmir-bornova': [79, 301, 'İzmir'],
  'kutahya': [259, 212, 'Kütahya'],
  'istanbul-rams-garden': [196, 81, 'İstanbul'],
  'sivas': [598, 202, 'Sivas']
};

function branchPin(branch) {
  const {slug, x, y, city, name} = branch;
  const [lx, ly, text] = labels[slug];
  const edge = lx < x ? -1 : 1;
  return `<a class="branch-pin" href="subeler/${slug}.html" target="_blank" rel="noopener" aria-label="${city} ${name} şubesinin adresini yeni sekmede aç">
    <title>${city} · ${name}</title>
    <path class="pin-leader" d="M${x} ${y}L${lx - edge * 6} ${ly}"/>
    <circle class="pin-halo" cx="${x}" cy="${y}" r="8"/>
    <circle class="pin-dot" cx="${x}" cy="${y}" r="3.5"/>
    <text x="${lx}" y="${ly + 5}" text-anchor="${edge < 0 ? 'end' : 'start'}">${text}</text>
    </a>`;
}

const ordered = [...branches].sort((a, b) =>
  a.city.localeCompare(b.city, 'tr') || a.name.localeCompare(b.name, 'tr')
);
section.innerHTML = `<div class="branch-shell"><div class="branch-heading"><h2>Şubelerimiz</h2></div>
  <div class="branch-map"><svg class="turkiye-map" viewBox="0 0 960 435" aria-label="Türkiye haritasındaki şubelerimiz">
    <image href="subeler/turkiye.svg" width="960" height="460"/>
    ${branches.map(branchPin).join('')}
  </svg>
  <small class="branch-attribution"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></small></div>
  <div class="venue-grid">${ordered.map(({slug,city,name}) => `<a href="subeler/${slug}.html" target="_blank" rel="noopener"><img src="fotograflar/subeler/${slug}.webp" alt="" loading="lazy"><span>${city} · ${name} ↗</span></a>`).join('')}</div></div>`;
})();
