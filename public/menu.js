(() => {
  const section = document.getElementById('menu');
  if (!section) return;
  const english = window.siteEnglish;
  const text = (tr, en) => english ? en : tr;
  section.setAttribute('aria-labelledby', 'menu-title');
  section.innerHTML = `
    <div class="cf-menu-inner">
      <div class="cf-menu-header">
        <div><p class="cf-menu-location">${text('Bafra şubesi', 'Bafra branch')}</p><h2 id="menu-title">${text('Menü', 'Menu')}</h2></div>
        <label class="cf-menu-filter">${text('Kategori', 'Category')}
          <select aria-label="${text('Menü kategorisi', 'Menu category')}"></select>
        </label>
      </div>
      <p class="cf-menu-count" role="status"></p>
      <div class="cf-menu-groups"></div><a class="cf-menu-more" hidden href="menu.html${english ? '?lang=en' : ''}">${text('Tüm menüyü ziyaret et', 'Explore the full menu')} ↗</a>
      <dialog class="cf-menu-dialog" aria-labelledby="cf-product-name">
        <button type="button" class="cf-menu-close" aria-label="${text('Ürün detayını kapat', 'Close product details')}">×</button>
        <div class="cf-menu-detail-img"></div>
        <div class="cf-menu-detail-text"><h3 id="cf-product-name"></h3><p></p><strong></strong></div>
      </dialog>
    </div>`;
  const filter = section.querySelector('select');
  const groups = section.querySelector('.cf-menu-groups');
  const count = section.querySelector('.cf-menu-count');
  const dialog = section.querySelector('dialog');
  const detailPicture = dialog.querySelector('.cf-menu-detail-img');
  filter.add(new Option(text('Tüm menü', 'Full menu'), 'all'));
  cacaoMenu.forEach(({name}, index) => filter.add(new Option(name, index)));
  function picture(product) {
    const image = new Image();
    image.src = product.img;
    image.alt = product.name;
    image.loading = 'lazy';
    image.decoding = 'async';
    return image;
  }
  function showDetail(product) {
    detailPicture.replaceChildren();
    detailPicture.hidden = !product.img;
    if (product.img) detailPicture.append(picture(product));
    dialog.querySelector('h3').textContent = product.name;
    dialog.querySelector('p').textContent = product.desc;
    dialog.querySelector('strong').textContent = product.price;
    dialog.showModal();
  }
  function card(product, category) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cf-menu-card';
    button.dataset.product = product.img.split('/').pop().replace(/\.webp$/, '');
    button.setAttribute('aria-label', product.name + text(' ürün detayları, ', ' details, ') + product.price);
    const figure = document.createElement('span');
    figure.className = 'cf-menu-figure';
    if (product.img) figure.append(picture(product));
    else {
      figure.classList.add('cf-menu-no-photo');
      figure.textContent = category;
    }
    const body = document.createElement('span');
    body.className = 'cf-menu-card-info';
    const name = document.createElement('span');
    name.className = 'cf-menu-product-name';
    name.textContent = product.name;
    const price = document.createElement('span');
    price.className = 'cf-menu-price';
    price.textContent = product.price;
    body.append(name, price);
    button.append(figure, body);
    button.addEventListener('click', () => showDetail(product));
    return button;
  }
  function render() {
    const selected = filter.value === 'all' ? cacaoMenu : [cacaoMenu[Number(filter.value)]];
    const preview = filter.value === 'all' && !section.hasAttribute('data-full-menu');
    section.querySelector('.cf-menu-more').hidden = !preview;
    if (preview) {
      const columns = matchMedia('(max-width:600px)').matches ? 2 : matchMedia('(max-width:990px)').matches ? 3 : 5;
      const grid = document.createElement('div');
      grid.className = 'cf-menu-grid';
      for (let i = 0; grid.childElementCount < columns * 5; i++) {
        let added = false;
        for (const category of selected) {
          if (category.products[i]) {
            grid.append(card(category.products[i], category.name));
            added = true;
          }
          if (grid.childElementCount === columns * 5) break;
        }
        if (!added) break;
      }
      groups.replaceChildren(grid);
      count.textContent = grid.childElementCount + text(' ürün gösteriliyor', ' items shown');
      return;
    }
    groups.replaceChildren(...selected.map(category => {
      const group = document.createElement('div');
      group.className = 'cf-menu-group';
      const title = document.createElement('h3');
      title.textContent = category.name;
      const grid = document.createElement('div');
      grid.className = 'cf-menu-grid';
      grid.append(...category.products.map(product => card(product, category.name)));
      group.append(title, grid);
      return group;
    }));
    count.textContent = selected.reduce((sum, category) => sum + category.products.length, 0) + text(' ürün', ' items');
  }
  for (const width of [600, 990]) {
    matchMedia('(max-width:' + width + 'px)').addEventListener('change', () => {
      if (filter.value === 'all' && !section.hasAttribute('data-full-menu')) render();
    });
  }
  filter.addEventListener('change', render);
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  render();
  if (section.hasAttribute('data-full-menu')) {
    const target = new URLSearchParams(location.search).get('product');
    if (target) {
      const match = [...groups.querySelectorAll('[data-product]')].find(node => node.dataset.product === target);
      if (match) {
        match.scrollIntoView({behavior:'instant', block:'center'});
        match.focus({preventScroll:true});
        match.click();
      }
    }
  }
})();
