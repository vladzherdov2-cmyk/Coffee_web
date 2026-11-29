const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Открыть меню');
  });
});

// Change the header call-to-action to reservations and point it to the contact details.
const headerAction = document.querySelector('.header-order');
if (headerAction) {
  headerAction.href = '#contacts';
  const arrow = headerAction.querySelector('span');
  headerAction.textContent = 'Записаться ';
  if (arrow) {
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    headerAction.append(arrow);
  }
  headerAction.setAttribute('aria-label', 'Записаться и перейти к контактам');
}

// Remove the secondary story link from the hero and repair the ticker's replacement glyph.
document.querySelector('.hero-actions .text-link')?.remove();
const ticker = document.querySelector('.ticker-track');
if (ticker) ticker.innerHTML = ticker.innerHTML.replaceAll('��', '✳');

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.menu-card').forEach((card) => {
      card.classList.toggle('hidden', category !== 'all' && card.dataset.category !== category);
    });
  });
});

let cartCountValue = 0;
let cartTotalValue = 0;
const cart = document.querySelector('.cart');
const countLabel = document.querySelector('#cart-count');
const totalLabel = document.querySelector('#cart-total');
const toast = document.querySelector('.toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 1800);
}

document.querySelectorAll('.add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    cartCountValue += 1;
    cartTotalValue += Number(button.dataset.price);
    countLabel.textContent = String(cartCountValue);
    totalLabel.textContent = `${cartTotalValue.toLocaleString('ru-RU')} ₽`;
    cart.classList.add('visible');
    showToast(`${button.dataset.name} добавлен в заказ`);
  });
});

document.querySelector('#cart-clear')?.addEventListener('click', () => {
  cartCountValue = 0;
  cartTotalValue = 0;
  countLabel.textContent = '0';
  totalLabel.textContent = '0 ₽';
  cart.classList.remove('visible');
  showToast('Заказ очищен');
});
