const navLinks = [...document.querySelectorAll('.mast nav a')];
const sections = navLinks.map(link => document.querySelector(link.hash));
const jug = document.querySelector('.pour');
function updateScroll() {
  const active = sections.filter(section => section.getBoundingClientRect().top <= innerHeight*.36).pop() || sections[0];
  navLinks.forEach(link => {
    if(link.hash === '#' + active.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  const progress = Math.min(1,Math.max(0,(innerHeight*.88 - jug.getBoundingClientRect().top)/(innerHeight*.57)));
  jug.style.setProperty('--flow', (7 + progress*104) + 'px');
}
let scheduled = false;
addEventListener('scroll', () => {
  if(scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {updateScroll();scheduled = false;});
},{passive:true});
addEventListener('resize',updateScroll);
updateScroll();

const galleryFrames = [...document.querySelectorAll('.taste-photos figure')];
const galleryPhotos = {
  fistora:'Fistora', roll:'Roll Kruvasan', oasis:'Oasis',
  'green-glow':'Green Glow', latte:'Latte', 'dubai-krep':'Dubai Krep', kruvasan:'Kruvasan',
  'lemon-aura':'Lemon Aura', peony:'Peony', lotus:'Lotus', velmora:'Velmora',
  cappuccino:'Cappuccino', 'cilek-limonata':'Çilekli limonata', jasmine:'Jasmine',
  darkness:'Darkness', 'black-roll':'Black Roll', 'cacao-cream':'Cacao Cream'
};
if (window.siteEnglish) Object.assign(galleryPhotos, {
  roll:'Croissant roll', 'dubai-krep':'Dubai crêpe', kruvasan:'Croissant', 'cilek-limonata':'Strawberry lemonade'
});
const plainPhotos = ['green-glow', 'latte', 'dubai-krep', 'kruvasan', 'cappuccino', 'cilek-limonata'];
const brandedPhotos = Object.keys(galleryPhotos).filter(key => !plainPhotos.includes(key));
let showPlainNext = true;
let galleryBusy = false;
async function rotateGallery() {
  if (galleryBusy || document.hidden) return;
  galleryBusy = true;
  try {
    const pool = [...(showPlainNext ? plainPhotos : brandedPhotos)];
    const incoming = await Promise.all(galleryFrames.map(async () => {
      const [key] = pool.splice(Math.floor(Math.random() * pool.length), 1);
      const image = new Image();
      image.src = 'fotograflar/galeri/' + key + '.webp';
      image.alt = galleryPhotos[key];
      await image.decode();
      return image;
    }));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      await Promise.all(incoming.map((image, index) => {
        image.className = 'incoming';
        galleryFrames[index].append(image);
        return image.animate([{opacity:0}, {opacity:1}], {duration:850, easing:'ease-in-out'}).finished;
      }));
    }
    incoming.forEach((image, index) => {
      image.className = '';
      galleryFrames[index].replaceChildren(image);
    });
    showPlainNext = !showPlainNext;
  } catch {
    // Keep the current quartet until the next tick if a photo cannot load.
  } finally {
    galleryBusy = false;
  }
}
setInterval(rotateGallery, 4000);

const wheel = document.querySelector('.wheel-sectors');
const caption = wheel.parentElement.querySelector('figcaption');
const pictured = cacaoMenu.flatMap(category => category.products).filter(product => product.img);
let visibleProducts = [];
let wheelTimer;
let touchResetTimer;
let touchInteraction = false;
let wheelRevision = 0;
function startWheelTimer() {
  clearInterval(wheelTimer);
  wheelTimer = setInterval(refreshWheel, 5500);
}
async function refreshWheel() {
  if (document.hidden || wheel.querySelector('.expanded') || wheel.contains(document.activeElement)) return;
  const available = pictured.filter(product => !visibleProducts.includes(product));
  const nextProducts = Array.from({length:4}, () => available.splice(Math.floor(Math.random()*available.length),1)[0]);
  const revision = ++wheelRevision;
  const links = nextProducts.map(product => {
    const link = document.createElement('a');
    const id = product.img.split('/').pop().replace(/\.webp$/, '');
    const query = new URLSearchParams({product:id, lang:document.documentElement.lang});
    link.href = 'menu.html?' + query;
    link.setAttribute('aria-label', product.name);
    const image = new Image();
    image.src = product.img;
    image.alt = '';
    link.append(image);
    function reveal() {
      clearTimeout(touchResetTimer);
      ++wheelRevision;
      clearInterval(wheelTimer);
      link.querySelector('.wheel-outgoing')?.remove();
      wheel.querySelector('.expanded')?.classList.remove('expanded');
      link.classList.add('expanded');
      caption.textContent = product.name;
    }
    link.onpointerenter = reveal;
    link.onfocus = reveal;
    return link;
  });
  try {
    await Promise.all(links.map(link => link.firstElementChild.decode()));
  } catch {
    return;
  }
  if (revision !== wheelRevision || document.hidden) return;
  const outgoing = Array.from(wheel.children, link => link.firstElementChild);
  visibleProducts = nextProducts;
  wheel.replaceChildren(...links);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    outgoing.forEach((image, i) => {
      image.className = 'wheel-outgoing';
      links[i].append(image);
      const fade = image.animate([{opacity:1}, {opacity:0}], {
        duration:650, delay:i * 55, easing:'ease-in-out', fill:'both'
      });
      fade.onfinish = () => image.remove();
    });
  }
}
function resetWheel() {
  clearTimeout(touchResetTimer);
  wheel.querySelector('.expanded')?.classList.remove('expanded');
  caption.textContent = '';
  startWheelTimer();
}
function scheduleTouchReset() {
  clearTimeout(touchResetTimer);
  touchResetTimer = setTimeout(() => {
    touchResetTimer = undefined;
    if (wheel.contains(document.activeElement)) document.activeElement.blur();
    resetWheel();
  }, 1000);
}
wheel.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch') return;
  touchInteraction = true;
  clearTimeout(touchResetTimer);
}, true);
document.addEventListener('pointerup', event => {
  if (event.pointerType !== 'touch' || !touchInteraction) return;
  touchInteraction = false;
  scheduleTouchReset();
}, true);
wheel.addEventListener('touchstart', () => {
  touchInteraction = true;
  clearTimeout(touchResetTimer);
}, {capture:true, passive:true});
document.addEventListener('touchend', () => {
  if (!touchInteraction) return;
  touchInteraction = false;
  scheduleTouchReset();
}, {capture:true, passive:true});
document.addEventListener('touchcancel', () => {
  if (!touchInteraction) return;
  touchInteraction = false;
  scheduleTouchReset();
}, {capture:true, passive:true});
wheel.onpointerleave = event => {
  if (event.pointerType === 'touch') scheduleTouchReset();
  else if (!wheel.contains(document.activeElement)) resetWheel();
};
wheel.onfocusout = event => {
  if (touchInteraction || touchResetTimer) return;
  if (!wheel.contains(event.relatedTarget) && !wheel.matches(':hover')) resetWheel();
};
refreshWheel();
startWheelTimer();
