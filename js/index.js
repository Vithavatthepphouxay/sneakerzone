document.addEventListener('DOMContentLoaded', function () {
  const host = document.getElementById('list');
  if (host && window.SneakerZone) {
    host.innerHTML = window.SneakerZone.products.slice(0, 5).map(function (p) {
      return '<article class="card"><span class="badge">' + p.discount + '</span><img src="images/' + p.image + '" alt="' + p.name + '"><h3>' + p.name + '</h3><div class="price">' + new Intl.NumberFormat('vi-VN').format(p.price) + ' \u20ab <s>' + new Intl.NumberFormat('vi-VN').format(p.oldPrice) + ' \u20ab</s></div><div class="rate">' + p.rating + ' (' + p.reviews + ' l\u01b0\u1ee3t \u0111\u00e1nh gi\u00e1)</div><div class="buy-row"><select class="product-size" aria-label="Ch\u1ecdn size gi\u00e0y">' + p.sizes.map(s => '<option value="' + s + '">Size ' + s + '</option>').join('') + '</select><button class="cart" type="button" data-add="' + p.id + '" aria-label="Th\u00eam v\u00e0o gi\u1ecf h\u00e0ng"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 11h11.6L21 8H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/></svg></button></div></article>';
    }).join('');
    host.querySelectorAll('[data-add]').forEach(function (button) {
      button.onclick = function () { window.SneakerZone.addToCart(button.dataset.add, button.closest('.card').querySelector('.product-size').value); };
    });
  }

  const slides = [
    { image: 'images/banner-nike-air-max.png', title: 'BƯỚC CÙNG', subtitle: 'ĐAM MÊ', description: 'Giày thể thao chất lượng – Phong cách dẫn đầu' },
    { image: 'images/banner-sale-jordan.png', title: 'ƯU ĐÃI LỚN', subtitle: 'ĐẾN 50%', description: 'Săn ngay những mẫu giày thể thao yêu thích' },
    { image: 'images/banner-adidas-ultraboost.png', title: 'NĂNG ĐỘNG', subtitle: 'MỖI NGÀY', description: 'Tự tin bứt phá cùng đôi giày phù hợp' }
  ];
  let current = 0;
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const dots = [...document.querySelectorAll('#dots span')];
  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    hero.querySelector('.shoe').src = slide.image;
    hero.querySelector('h1').innerHTML = slide.title + '<span>' + slide.subtitle + '</span>';
    hero.querySelector('.txt p').innerHTML = slide.description;
    dots.forEach((dot, i) => dot.classList.toggle('on', i === current));
  }
  window.go = function (step) { showSlide(current + step); };
  dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
  let timer = setInterval(() => showSlide(current + 1), 5000);
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', () => { clearInterval(timer); timer = setInterval(() => showSlide(current + 1), 5000); });
});
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (!menuToggle || !mainNav) return;

    menuToggle.addEventListener('click', function () {
        mainNav.classList.toggle('active');

        const isOpen = mainNav.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            mainNav.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
});