(() => {
  // Province and district names from turkiyeapi.dev/api/v1/provinces.
  const provinces = {
    "Adana": ["Aladağ", "Ceyhan", "Çukurova", "Feke", "İmamoğlu", "Karaisalı", "Karataş", "Kozan", "Pozantı", "Saimbeyli", "Sarıçam", "Seyhan", "Tufanbeyli", "Yumurtalık", "Yüreğir"],
    "Adıyaman": ["Besni", "Çelikhan", "Gerger", "Gölbaşı", "Kahta", "Merkez", "Samsat", "Sincik", "Tut"],
    "Afyonkarahisar": ["Başmakçı", "Bayat", "Bolvadin", "Çay", "Çobanlar", "Dazkırı", "Dinar", "Emirdağ", "Evciler", "Hocalar", "İhsaniye", "İscehisar", "Kızılören", "Merkez", "Sandıklı", "Sinanpaşa", "Sultandağı", "Şuhut"],
    "Ağrı": ["Diyadin", "Doğubayazıt", "Eleşkirt", "Hamur", "Merkez", "Patnos", "Taşlıçay", "Tutak"],
    "Amasya": ["Göynücek", "Gümüşhacıköy", "Hamamözü", "Merkez", "Merzifon", "Suluova", "Taşova"],
    "Ankara": ["Akyurt", "Altındağ", "Ayaş", "Bala", "Beypazarı", "Çamlıdere", "Çankaya", "Çubuk", "Elmadağ", "Etimesgut", "Evren", "Gölbaşı", "Güdül", "Haymana", "Kahramankazan", "Kalecik", "Keçiören", "Kızılcahamam", "Mamak", "Nallıhan", "Polatlı", "Pursaklar", "Sincan", "Şereflikoçhisar", "Yenimahalle"],
    "Antalya": ["Akseki", "Aksu", "Alanya", "Demre", "Döşemealtı", "Elmalı", "Finike", "Gazipaşa", "Gündoğmuş", "İbradı", "Kaş", "Kemer", "Kepez", "Konyaaltı", "Korkuteli", "Kumluca", "Manavgat", "Muratpaşa", "Serik"],
    "Artvin": ["Ardanuç", "Arhavi", "Borçka", "Hopa", "Kemalpaşa", "Merkez", "Murgul", "Şavşat", "Yusufeli"],
    "Aydın": ["Bozdoğan", "Buharkent", "Çine", "Didim", "Efeler", "Germencik", "İncirliova", "Karacasu", "Karpuzlu", "Koçarlı", "Köşk", "Kuşadası", "Kuyucak", "Nazilli", "Söke", "Sultanhisar", "Yenipazar"],
    "Balıkesir": ["Altıeylül", "Ayvalık", "Balya", "Bandırma", "Bigadiç", "Burhaniye", "Dursunbey", "Edremit", "Erdek", "Gömeç", "Gönen", "Havran", "İvrindi", "Karesi", "Kepsut", "Manyas", "Marmara", "Savaştepe", "Sındırgı", "Susurluk"],
    "Bilecik": ["Bozüyük", "Gölpazarı", "İnhisar", "Merkez", "Osmaneli", "Pazaryeri", "Söğüt", "Yenipazar"],
    "Bingöl": ["Adaklı", "Genç", "Karlıova", "Kiğı", "Merkez", "Solhan", "Yayladere", "Yedisu"],
    "Bitlis": ["Adilcevaz", "Ahlat", "Güroymak", "Hizan", "Merkez", "Mutki", "Tatvan"],
    "Bolu": ["Dörtdivan", "Gerede", "Göynük", "Kıbrıscık", "Mengen", "Merkez", "Mudurnu", "Seben", "Yeniçağa"],
    "Burdur": ["Ağlasun", "Altınyayla", "Bucak", "Çavdır", "Çeltikçi", "Gölhisar", "Karamanlı", "Kemer", "Merkez", "Tefenni", "Yeşilova"],
    "Bursa": ["Büyükorhan", "Gemlik", "Gürsu", "Harmancık", "İnegöl", "İznik", "Karacabey", "Keles", "Kestel", "Mudanya", "Mustafakemalpaşa", "Nilüfer", "Orhaneli", "Orhangazi", "Osmangazi", "Yenişehir", "Yıldırım"],
    "Çanakkale": ["Ayvacık", "Bayramiç", "Biga", "Bozcaada", "Çan", "Eceabat", "Ezine", "Gelibolu", "Gökçeada", "Lapseki", "Merkez", "Yenice"],
    "Çankırı": ["Atkaracalar", "Bayramören", "Çerkeş", "Eldivan", "Ilgaz", "Kızılırmak", "Korgun", "Kurşunlu", "Merkez", "Orta", "Şabanözü", "Yapraklı"],
    "Çorum": ["Alaca", "Bayat", "Boğazkale", "Dodurga", "İskilip", "Kargı", "Laçin", "Mecitözü", "Merkez", "Oğuzlar", "Ortaköy", "Osmancık", "Sungurlu", "Uğurludağ"],
    "Denizli": ["Acıpayam", "Babadağ", "Baklan", "Bekilli", "Beyağaç", "Bozkurt", "Buldan", "Çal", "Çameli", "Çardak", "Çivril", "Güney", "Honaz", "Kale", "Merkezefendi", "Pamukkale", "Sarayköy", "Serinhisar", "Tavas"],
    "Diyarbakır": ["Bağlar", "Bismil", "Çermik", "Çınar", "Çüngüş", "Dicle", "Eğil", "Ergani", "Hani", "Hazro", "Kayapınar", "Kocaköy", "Kulp", "Lice", "Silvan", "Sur", "Yenişehir"],
    "Edirne": ["Enez", "Havsa", "İpsala", "Keşan", "Lalapaşa", "Meriç", "Merkez", "Süloğlu", "Uzunköprü"],
    "Elazığ": ["Ağın", "Alacakaya", "Arıcak", "Baskil", "Karakoçan", "Keban", "Kovancılar", "Maden", "Merkez", "Palu", "Sivrice"],
    "Erzincan": ["Çayırlı", "İliç", "Kemah", "Kemaliye", "Merkez", "Otlukbeli", "Refahiye", "Tercan", "Üzümlü"],
    "Erzurum": ["Aşkale", "Aziziye", "Çat", "Hınıs", "Horasan", "İspir", "Karaçoban", "Karayazı", "Köprüköy", "Narman", "Oltu", "Olur", "Palandöken", "Pasinler", "Pazaryolu", "Şenkaya", "Tekman", "Tortum", "Uzundere", "Yakutiye"],
    "Eskişehir": ["Alpu", "Beylikova", "Çifteler", "Günyüzü", "Han", "İnönü", "Mahmudiye", "Mihalgazi", "Mihalıççık", "Odunpazarı", "Sarıcakaya", "Seyitgazi", "Sivrihisar", "Tepebaşı"],
    "Gaziantep": ["Araban", "İslahiye", "Karkamış", "Nizip", "Nurdağı", "Oğuzeli", "Şahinbey", "Şehitkamil", "Yavuzeli"],
    "Giresun": ["Alucra", "Bulancak", "Çamoluk", "Çanakçı", "Dereli", "Doğankent", "Espiye", "Eynesil", "Görele", "Güce", "Keşap", "Merkez", "Piraziz", "Şebinkarahisar", "Tirebolu", "Yağlıdere"],
    "Gümüşhane": ["Kelkit", "Köse", "Kürtün", "Merkez", "Şiran", "Torul"],
    "Hakkari": ["Çukurca", "Derecik", "Merkez", "Şemdinli", "Yüksekova"],
    "Hatay": ["Altınözü", "Antakya", "Arsuz", "Belen", "Defne", "Dörtyol", "Erzin", "Hassa", "İskenderun", "Kırıkhan", "Kumlu", "Payas", "Reyhanlı", "Samandağ", "Yayladağı"],
    "Isparta": ["Aksu", "Atabey", "Eğirdir", "Gelendost", "Gönen", "Keçiborlu", "Merkez", "Senirkent", "Sütçüler", "Şarkikaraağaç", "Uluborlu", "Yalvaç", "Yenişarbademli"],
    "Mersin": ["Akdeniz", "Anamur", "Aydıncık", "Bozyazı", "Çamlıyayla", "Erdemli", "Gülnar", "Mezitli", "Mut", "Silifke", "Tarsus", "Toroslar", "Yenişehir"],
    "İstanbul": ["Adalar", "Arnavutköy", "Ataşehir", "Avcılar", "Bağcılar", "Bahçelievler", "Bakırköy", "Başakşehir", "Bayrampaşa", "Beşiktaş", "Beykoz", "Beylikdüzü", "Beyoğlu", "Büyükçekmece", "Çatalca", "Çekmeköy", "Esenler", "Esenyurt", "Eyüpsultan", "Fatih", "Gaziosmanpaşa", "Güngören", "Kadıköy", "Kağıthane", "Kartal", "Küçükçekmece", "Maltepe", "Pendik", "Sancaktepe", "Sarıyer", "Silivri", "Sultanbeyli", "Sultangazi", "Şile", "Şişli", "Tuzla", "Ümraniye", "Üsküdar", "Zeytinburnu"],
    "İzmir": ["Aliağa", "Balçova", "Bayındır", "Bayraklı", "Bergama", "Beydağ", "Bornova", "Buca", "Çeşme", "Çiğli", "Dikili", "Foça", "Gaziemir", "Güzelbahçe", "Karabağlar", "Karaburun", "Karşıyaka", "Kemalpaşa", "Kınık", "Kiraz", "Konak", "Menderes", "Menemen", "Narlıdere", "Ödemiş", "Seferihisar", "Selçuk", "Tire", "Torbalı", "Urla"],
    "Kars": ["Akyaka", "Arpaçay", "Digor", "Kağızman", "Merkez", "Sarıkamış", "Selim", "Susuz"],
    "Kastamonu": ["Abana", "Ağlı", "Araç", "Azdavay", "Bozkurt", "Cide", "Çatalzeytin", "Daday", "Devrekani", "Doğanyurt", "Hanönü", "İhsangazi", "İnebolu", "Küre", "Merkez", "Pınarbaşı", "Seydiler", "Şenpazar", "Taşköprü", "Tosya"],
    "Kayseri": ["Akkışla", "Bünyan", "Develi", "Felahiye", "Hacılar", "İncesu", "Kocasinan", "Melikgazi", "Özvatan", "Pınarbaşı", "Sarıoğlan", "Sarız", "Talas", "Tomarza", "Yahyalı", "Yeşilhisar"],
    "Kırklareli": ["Babaeski", "Demirköy", "Kofçaz", "Lüleburgaz", "Merkez", "Pehlivanköy", "Pınarhisar", "Vize"],
    "Kırşehir": ["Akçakent", "Akpınar", "Boztepe", "Çiçekdağı", "Kaman", "Merkez", "Mucur"],
    "Kocaeli": ["Başiskele", "Çayırova", "Darıca", "Derince", "Dilovası", "Gebze", "Gölcük", "İzmit", "Kandıra", "Karamürsel", "Kartepe", "Körfez"],
    "Konya": ["Ahırlı", "Akören", "Akşehir", "Altınekin", "Beyşehir", "Bozkır", "Cihanbeyli", "Çeltik", "Çumra", "Derbent", "Derebucak", "Doğanhisar", "Emirgazi", "Ereğli", "Güneysınır", "Hadim", "Halkapınar", "Hüyük", "Ilgın", "Kadınhanı", "Karapınar", "Karatay", "Kulu", "Meram", "Sarayönü", "Selçuklu", "Seydişehir", "Taşkent", "Tuzlukçu", "Yalıhüyük", "Yunak"],
    "Kütahya": ["Altıntaş", "Aslanapa", "Çavdarhisar", "Domaniç", "Dumlupınar", "Emet", "Gediz", "Hisarcık", "Merkez", "Pazarlar", "Simav", "Şaphane", "Tavşanlı"],
    "Malatya": ["Akçadağ", "Arapgir", "Arguvan", "Battalgazi", "Darende", "Doğanşehir", "Doğanyol", "Hekimhan", "Kale", "Kuluncak", "Pütürge", "Yazıhan", "Yeşilyurt"],
    "Manisa": ["Ahmetli", "Akhisar", "Alaşehir", "Demirci", "Gölmarmara", "Gördes", "Kırkağaç", "Köprübaşı", "Kula", "Salihli", "Sarıgöl", "Saruhanlı", "Selendi", "Soma", "Şehzadeler", "Turgutlu", "Yunusemre"],
    "Kahramanmaraş": ["Afşin", "Andırın", "Çağlayancerit", "Dulkadiroğlu", "Ekinözü", "Elbistan", "Göksun", "Nurhak", "Onikişubat", "Pazarcık", "Türkoğlu"],
    "Mardin": ["Artuklu", "Dargeçit", "Derik", "Kızıltepe", "Mazıdağı", "Midyat", "Nusaybin", "Ömerli", "Savur", "Yeşilli"],
    "Muğla": ["Bodrum", "Dalaman", "Datça", "Fethiye", "Kavaklıdere", "Köyceğiz", "Marmaris", "Menteşe", "Milas", "Ortaca", "Seydikemer", "Ula", "Yatağan"],
    "Muş": ["Bulanık", "Hasköy", "Korkut", "Malazgirt", "Merkez", "Varto"],
    "Nevşehir": ["Acıgöl", "Avanos", "Derinkuyu", "Gülşehir", "Hacıbektaş", "Kozaklı", "Merkez", "Ürgüp"],
    "Niğde": ["Altunhisar", "Bor", "Çamardı", "Çiftlik", "Merkez", "Ulukışla"],
    "Ordu": ["Akkuş", "Altınordu", "Aybastı", "Çamaş", "Çatalpınar", "Çaybaşı", "Fatsa", "Gölköy", "Gülyalı", "Gürgentepe", "İkizce", "Kabadüz", "Kabataş", "Korgan", "Kumru", "Mesudiye", "Perşembe", "Ulubey", "Ünye"],
    "Rize": ["Ardeşen", "Çamlıhemşin", "Çayeli", "Derepazarı", "Fındıklı", "Güneysu", "Hemşin", "İkizdere", "İyidere", "Kalkandere", "Merkez", "Pazar"],
    "Sakarya": ["Adapazarı", "Akyazı", "Arifiye", "Erenler", "Ferizli", "Geyve", "Hendek", "Karapürçek", "Karasu", "Kaynarca", "Kocaali", "Pamukova", "Sapanca", "Serdivan", "Söğütlü", "Taraklı"],
    "Samsun": ["19 Mayıs", "Alaçam", "Asarcık", "Atakum", "Ayvacık", "Bafra", "Canik", "Çarşamba", "Havza", "İlkadım", "Kavak", "Ladik", "Salıpazarı", "Tekkeköy", "Terme", "Vezirköprü", "Yakakent"],
    "Siirt": ["Baykan", "Eruh", "Kurtalan", "Merkez", "Pervari", "Şirvan", "Tillo"],
    "Sinop": ["Ayancık", "Boyabat", "Dikmen", "Durağan", "Erfelek", "Gerze", "Merkez", "Saraydüzü", "Türkeli"],
    "Sivas": ["Akıncılar", "Altınyayla", "Divriği", "Doğanşar", "Gemerek", "Gölova", "Gürün", "Hafik", "İmranlı", "Kangal", "Koyulhisar", "Merkez", "Suşehri", "Şarkışla", "Ulaş", "Yıldızeli", "Zara"],
    "Tekirdağ": ["Çerkezköy", "Çorlu", "Ergene", "Hayrabolu", "Kapaklı", "Malkara", "Marmaraereğlisi", "Muratlı", "Saray", "Süleymanpaşa", "Şarköy"],
    "Tokat": ["Almus", "Artova", "Başçiftlik", "Erbaa", "Merkez", "Niksar", "Pazar", "Reşadiye", "Sulusaray", "Turhal", "Yeşilyurt", "Zile"],
    "Trabzon": ["Akçaabat", "Araklı", "Arsin", "Beşikdüzü", "Çarşıbaşı", "Çaykara", "Dernekpazarı", "Düzköy", "Hayrat", "Köprübaşı", "Maçka", "Of", "Ortahisar", "Sürmene", "Şalpazarı", "Tonya", "Vakfıkebir", "Yomra"],
    "Tunceli": ["Çemişgezek", "Hozat", "Mazgirt", "Merkez", "Nazımiye", "Ovacık", "Pertek", "Pülümür"],
    "Şanlıurfa": ["Akçakale", "Birecik", "Bozova", "Ceylanpınar", "Eyyübiye", "Halfeti", "Haliliye", "Harran", "Hilvan", "Karaköprü", "Siverek", "Suruç", "Viranşehir"],
    "Uşak": ["Banaz", "Eşme", "Karahallı", "Merkez", "Sivaslı", "Ulubey"],
    "Van": ["Bahçesaray", "Başkale", "Çaldıran", "Çatak", "Edremit", "Erciş", "Gevaş", "Gürpınar", "İpekyolu", "Muradiye", "Özalp", "Saray", "Tuşba"],
    "Yozgat": ["Akdağmadeni", "Aydıncık", "Boğazlıyan", "Çandır", "Çayıralan", "Çekerek", "Kadışehri", "Merkez", "Saraykent", "Sarıkaya", "Sorgun", "Şefaatli", "Yenifakılı", "Yerköy"],
    "Zonguldak": ["Alaplı", "Çaycuma", "Devrek", "Ereğli", "Gökçebey", "Kilimli", "Kozlu", "Merkez"],
    "Aksaray": ["Ağaçören", "Eskil", "Gülağaç", "Güzelyurt", "Merkez", "Ortaköy", "Sarıyahşi", "Sultanhanı"],
    "Bayburt": ["Aydıntepe", "Demirözü", "Merkez"],
    "Karaman": ["Ayrancı", "Başyayla", "Ermenek", "Kazımkarabekir", "Merkez", "Sarıveliler"],
    "Kırıkkale": ["Bahşılı", "Balışeyh", "Çelebi", "Delice", "Karakeçili", "Keskin", "Merkez", "Sulakyurt", "Yahşihan"],
    "Batman": ["Beşiri", "Gercüş", "Hasankeyf", "Kozluk", "Merkez", "Sason"],
    "Şırnak": ["Beytüşşebap", "Cizre", "Güçlükonak", "İdil", "Merkez", "Silopi", "Uludere"],
    "Bartın": ["Amasra", "Kurucaşile", "Merkez", "Ulus"],
    "Ardahan": ["Çıldır", "Damal", "Göle", "Hanak", "Merkez", "Posof"],
    "Iğdır": ["Aralık", "Karakoyunlu", "Merkez", "Tuzluca"],
    "Yalova": ["Altınova", "Armutlu", "Çınarcık", "Çiftlikköy", "Merkez", "Termal"],
    "Karabük": ["Eflani", "Eskipazar", "Merkez", "Ovacık", "Safranbolu", "Yenice"],
    "Kilis": ["Elbeyli", "Merkez", "Musabeyli", "Polateli"],
    "Osmaniye": ["Bahçe", "Düziçi", "Hasanbeyli", "Kadirli", "Merkez", "Sumbas", "Toprakkale"],
    "Düzce": ["Akçakoca", "Cumayeri", "Çilimli", "Gölyaka", "Gümüşova", "Kaynaşlı", "Merkez", "Yığılca"]
  };
  const email = 'info@cacaofactoryco.com.tr';
  const company = 'CACAO FACTORY CO. GIDA SANAYİ VE TİCARET LİMİTED ŞİRKETİ';
  const address = 'İshaklı Mahallesi, Malazgirt 1. Sokak No: 47/A, Bafra/Samsun';
  const franchise = document.getElementById('franchise');
  const contact = document.getElementById('iletisim');
  if (!franchise || !contact) return;

  const english = window.siteEnglish === true;
  const t = (tr, en) => english ? en : tr;
  const labels = {
    "Ad soyad": "Full name",
    "Meslek": "Occupation",
    "Telefon": "Phone",
    "E-posta adresiniz": "Email address",
    "Şehir": "Province",
    "İlçe": "District",
    "Semt": "Neighbourhood",
    "Mülkiyet durumu": "Property ownership",
    "İç alan (m²)": "Indoor area (m²)",
    "Dış alan (m²)": "Outdoor area (m²)",
    "İl seçin": "Select a province",
    "İlçe seçin": "Select a district",
    "Önce il seçin": "Select a province first",
    "Seçin": "Select an option",
    "Kiralık": "Rented",
    "Kendime ait": "Owned",
    "Konu": "Subject",
    "Yatırım bütçesi": "Investment budget (TRY)",
    "Mesajınız": "Your message"
};
  const labelText = label => english ? (labels[label] || label) : label;

  function input(label, type = 'text', attributes = '') {
    return `<label class="cf-field"><span>${labelText(label)}</span><input name="${label}" type="${type}" required ${attributes}></label>`;
  }
  function select(label, placeholder, options = [], attributes = '') {
    return `<label class="cf-field"><span>${labelText(label)}</span><select name="${label}" required ${attributes}><option value="">${labelText(placeholder)}</option>${options.map(value => `<option value="${value}">${labelText(value)}</option>`).join('')}</select></label>`;
  }
  function endForm(kind) {
    return `<div class="cf-form-end">
      <div class="cf-consent"><input id="${kind}-check" type="checkbox" required>
        <div><label for="${kind}-check">${t("Kişisel Verilerin Korunması Kanunu gereğince, kişisel verilerimin işlenmesine ilişkin", "Under the Turkish Personal Data Protection Law, I have read the")}</label> <button type="button" class="cf-law-link" data-notice="${kind}">${t("Aydınlatma Metnini", "Privacy Notice")}</button> <label for="${kind}-check">${t("okudum.", "on the processing of my personal data.")}</label></div>
      </div>
      <button class="cf-action" type="submit">${t("Gönder", "Submit")} <span aria-hidden="true">↗</span></button>
      <p class="cf-result" role="status" hidden></p>
    </div>`;
  }
  const identity = () => input('Ad soyad','text','autocomplete="name" maxlength="120"');
  const phone = () => input('Telefon','tel','autocomplete="tel" maxlength="35"');
  const mail = () => input('E-posta adresiniz','email','autocomplete="email" maxlength="254"');
  franchise.innerHTML = `<div class="cf-layout">
    <div class="cf-intro">
      <h2>Franchise</h2>
      <img class="cf-photo" src="fotograflar/franchise-cappuccino.webp" alt="${t("Cacao Factory fincanında cappuccino ve yanında çilekli bir tatlı", "A cappuccino in a Cacao Factory cup beside a strawberry dessert")}" loading="lazy" width="880" height="670">
      <h3>${t("Neden bizi tercih etmelisiniz?", "Why choose us?")}</h3>
      <p>${t("Bir tabak tatlıyı paylaşan ailelere, kahvesi eşliğinde soluklanan misafirlere aynı sıcaklıkla yer açıyoruz. Ferah oturma alanlarımızda çikolatalı tarifler ve taze demlenmiş kahveler, masada biraz daha kalmak için güzel bir sebep.", "Families sharing a dessert and guests stopping by for coffee receive the same warm welcome. Our airy seating, chocolate desserts and freshly brewed coffees give everyone a reason to linger.")}</p>
    </div>
    <div class="cf-panel"><h3>${t("Franchise başvurusu", "Franchise application")}</h3><form class="cf-form" data-kind="franchise">
      ${identity()}
      ${input('Meslek','text','autocomplete="organization-title" maxlength="120"')}
      ${phone()}${mail()}
      ${select('Şehir','İl seçin',Object.keys(provinces).sort((a,b)=>a.localeCompare(b,'tr')),'data-city')}
      ${select('İlçe','Önce il seçin',[],'data-district disabled')}
      ${input('Semt','text','data-semt disabled maxlength="150"')}
      ${select('Mülkiyet durumu','Seçin',['Kiralık','Kendime ait'])}
      ${input('İç alan (m²)','number','min="0" step="any" inputmode="decimal"')}
      ${input('Dış alan (m²)','number','min="0" step="any" inputmode="decimal"')}
      <label class="cf-field cf-full"><span>${t("Yatırım bütçesi (TL)", "Investment budget (TRY)")}</span><input name="Yatırım bütçesi" data-budget inputmode="numeric" placeholder="10.000.000" required maxlength="160"></label>
      ${endForm('franchise')}
    </form></div>
  </div>`;
  contact.innerHTML = `<div class="cf-layout">
    <div class="cf-intro"><h2>${t("İletişim", "Contact")}</h2>
      <address class="cf-address"><p>${address}</p>
        <a href="tel:+905434656155">0543 465 61 55</a>
        <a href="mailto:${email}">${email}</a>
        <a href="https://www.instagram.com/cacaofactoryco/" target="_blank" rel="noopener noreferrer">@cacaofactoryco <span aria-hidden="true">↗</span></a>
      </address>
    </div>
    <div class="cf-panel"><h3>${t("Bize yazın", "Write to us")}</h3><form class="cf-form" data-kind="iletisim">
      ${identity()}${mail()}${phone()}${input('Konu','text','maxlength="150"')}
      <label class="cf-field cf-full"><span>${t("Mesajınız", "Your message")}</span><textarea required name="Mesajınız" rows="4" maxlength="3500"></textarea></label>
      ${endForm('iletisim')}
    </form></div>
  </div>`;
  const budget = franchise.querySelector('[data-budget]');
  budget.addEventListener('beforeinput', event => {
    const pos = budget.selectionStart;
    if (pos !== budget.selectionEnd) return;
    if (event.inputType === 'deleteContentBackward' && budget.value[pos - 1] === '.') {
      budget.setSelectionRange(Math.max(0, pos - 2), pos);
    } else if (event.inputType === 'deleteContentForward' && budget.value[pos] === '.') {
      budget.setSelectionRange(pos, pos + 2);
    }
  });
  budget.addEventListener('input', () => {
    const raw = budget.value;
    const rightDigits = raw.slice(budget.selectionStart).replace(/\D/g, '').length;
    const digits = raw.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    if (raw === formatted) return;
    budget.value = formatted;
    let caret = formatted.length;
    for (let remaining = rightDigits; caret > 0 && remaining > 0;) {
      if (formatted[--caret] !== '.') remaining--;
    }
    budget.setSelectionRange(caret, caret);
  });
  const city = franchise.querySelector('[data-city]');
  const district = franchise.querySelector('[data-district]');
  const semt = franchise.querySelector('[data-semt]');
  city.addEventListener('change', () => {
    district.replaceChildren(new Option(labelText(city.value ? 'İlçe seçin' : 'Önce il seçin'), ''));
    for (const name of (provinces[city.value] || []).slice().sort((a,b)=>a.localeCompare(b,'tr'))) {
      district.add(new Option(name, name));
    }
    district.disabled = !city.value;
    semt.value = '';
    semt.disabled = true;
  });
  district.addEventListener('change', () => {
    semt.disabled = !district.value;
    semt.value = '';
  });

  const dialog = document.createElement('dialog');
  dialog.className = 'cf-notice';
  dialog.setAttribute('aria-labelledby', 'cf-notice-title');
  document.body.append(dialog);
  for (const section of [contact, franchise]) {
    const form = section.querySelector('form');
    const kind = form.dataset.kind;
    if (english) {
      form.addEventListener('invalid', event => {
        const field = event.target;
        const validity = field.validity;
        if (validity.valueMissing) {
          const prompt = field.type === 'checkbox' ? 'Please confirm that you have read the privacy notice.'
            : field.tagName === 'SELECT' ? 'Please select an option.' : 'Please complete this field.';
          field.setCustomValidity(prompt);
        } else if (validity.typeMismatch && field.type === 'email') {
          field.setCustomValidity('Please enter a valid email address.');
        } else if (validity.rangeUnderflow || validity.badInput) {
          field.setCustomValidity('Please enter a number of zero or greater.');
        }
      }, true);
      form.addEventListener('input', event => event.target.setCustomValidity(''));
      form.addEventListener('change', event => event.target.setCustomValidity(''));
    }
    form.querySelector('[data-notice]').addEventListener('click', () => {
      const isFranchise = kind === 'franchise';
      const refFile = isFranchise ? 'Franchise talebinde bulunanlar Aydınlatma Metni' : 'Websitesi İletişim Aydınlatma Metni';
      dialog.innerHTML = `<div class="cf-dialog-head"><h2 id="cf-notice-title">${isFranchise ? t('Franchise başvurusu aydınlatma metni','Franchise application privacy notice') : t('İletişim formu aydınlatma metni','Contact form privacy notice')}</h2><button type="button" aria-label="${t("Kapat", "Close")}" autofocus>×</button></div>
        <p>${t('Bu form kapsamında veri sorumlusu', 'The data controller for this form is')} ${company}${t('’dir. İletişim adresimiz', '. Our contact address is')} ${address}.</p>
        <h3>${t("Hangi bilgileri, hangi amaçla işliyoruz?", "What information do we process and why?")}</h3>
        <p>${isFranchise ? t("Adınızı, iletişim bilgilerinizi, mesleğinizi, önerdiğiniz yerin konumunu, kullanım alanını, mülkiyet durumunu ve bütçenizi başvurunuzu değerlendirmek ve olası franchise sözleşmesi için sizinle görüşmek amacıyla kullanıyoruz. Bu işlemenin hukuki dayanağı, Kanun’un 5/2-c maddesi kapsamında sözleşmenin kurulmasıyla doğrudan ilgili olmasıdır.", "We use your name, contact details, occupation, proposed location, floor area, property ownership and investment budget to assess your application and discuss a possible franchise agreement. The legal basis is the necessity of processing directly related to entering into a contract under Article 5/2(c) of the Law.") : t("Adınızı, e-posta adresinizi, telefonunuzu, yazdığınız konuyu ve mesajı, talebinizi inceleyip size yanıt vermek için kullanıyoruz. İletişim taleplerini yanıtlamaya yönelik meşru menfaatimiz, temel hak ve özgürlüklerinizi zedelememek koşuluyla, Kanun’un 5/2-f maddesi kapsamında işlemenin hukuki dayanağıdır.", "We use your name, email address, phone number, subject and message to review and reply to your request. Our legitimate interest in responding to enquiries is the legal basis under Article 5/2(f) of the Law, provided your fundamental rights and freedoms are protected.")}</p>
        <h3>${t("Bilgileriniz nasıl iletilir?", "How is your information sent?")}</h3><p>${t("Formu gönderdiğinizde bilgileriniz Vercel üzerinden şirketin Supabase veritabanına iletilir. Şirket yetkilileri talebinizi değerlendirmek için bu kayda erişebilir.", "When you submit the form, your information is sent through Vercel to the company's Supabase database. Authorised company personnel can access the record to review your request.")}</p>
        <h3>${t("Haklarınızı nasıl kullanabilirsiniz?", "How can you exercise your rights?")}</h3><p>${t("Kanun’un 11. maddesi uyarınca verilerinizin işlenip işlenmediğini, işleme amacını, amaca uygun kullanımını ve yurt içi veya yurt dışındaki alıcıları öğrenebilirsiniz. Eksik ya da yanlış bilgilerin düzeltilmesini, koşulları oluştuğunda silinmesini veya yok edilmesini ve bu işlemlerin alıcılara bildirilmesini isteyebilirsiniz. Yalnızca otomatik değerlendirme sonucu aleyhinize doğan sonuca itiraz edebilir ve hukuka aykırı işleme nedeniyle uğradığınız zararın giderilmesini talep edebilirsiniz.", "Under Article 11 of the Law, you may ask whether your data is processed, for what purposes, whether it is used accordingly and who receives it in Türkiye or abroad. You may request correction of inaccurate or incomplete data, deletion or destruction where the relevant conditions are met, and notification of recipients. You may object to an adverse outcome resulting solely from automated processing and seek compensation for damage arising from unlawful processing.")}</p>
        <p>${t("Başvurunuzu yukarıdaki adrese yazılı olarak iletebilirsiniz. Ayrıntılı bilgi için", "You may submit your request in writing to the address above. For further information, contact us at")} <a href="mailto:${email}">${email}</a>${t(' adresinden bize ulaşabilirsiniz.', '.')}</p>
        <p class="cf-sources"><a href="https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-" target="_blank" rel="noopener">${t("KVKK · Aydınlatma yükümlülüğü ↗", "KVKK · Duty to inform ↗")}</a><a href="https://www.colombiacoffeetr.com.tr/uploads/kvkk/${encodeURIComponent(refFile)}.pdf" target="_blank" rel="noopener">${t("Colombia Coffee · Referans metin ↗", "Colombia Coffee · Reference notice ↗")}</a></p>`;
      dialog.querySelector('button').addEventListener('click',()=>dialog.close());
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    let requestId;
    let submitting = false;
    const result = form.querySelector('.cf-result');
    form.addEventListener('input', () => { requestId = undefined; result.hidden = true; });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (submitting || !form.reportValidity()) return;
      const fields = Object.fromEntries(new FormData(form));
      const acknowledged = form.querySelector('input[type=checkbox]').checked;
      submitting = true;
      requestId ||= crypto.randomUUID();
      const button = form.querySelector('[type=submit]');
      button.disabled = true;
      result.hidden = false;
      result.textContent = t('Gönderiliyor…','Submitting…');
      try {
        const reply = await fetch('/api/submissions', {
          method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify({id:requestId,kind,fields,acknowledged})
        });
        if (reply.status !== 204) throw new Error();
        form.reset();
        if (kind === 'franchise') city.dispatchEvent(new Event('change'));
        requestId = undefined;
        result.textContent = t('Talebiniz kaydedildi. Teşekkür ederiz.','Your submission has been received. Thank you.');
      } catch {
        result.textContent = t('Gönderim doğrulanamadı. Lütfen tekrar deneyin.','Delivery could not be confirmed. Please try again.');
      } finally {
        button.disabled = false;
        submitting = false;
      }
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
})();
