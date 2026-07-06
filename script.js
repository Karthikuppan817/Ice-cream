let cart = [];

const uiController = {
  toggleCart,
  toggleTheme,
  proceedToPay,
  closeCheckout,
  completePayment,
  failedVerification,
  toggleFavorite,
};

const cartManager = {
  addToCart,
};

window.uiController = uiController;
window.cartManager = cartManager;

const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartEmptyState = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartCounter = document.getElementById('cart-counter');
const cartTotalDisplay = document.getElementById('cart-total');

function toggleCart() {
  cartDrawer.classList.toggle('open');
  cartOverlay.classList.toggle('open');
  renderCart();
}

function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCartCounter();
  showToast(`Scooped! ${name} added to bucket.`, 'icecream');
}

function updateCartCounter() {
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartCounter.innerText = count;
  if (count > 0) {
    cartCounter.classList.remove('scale-0');
    cartCounter.classList.add('scale-100');
  } else {
    cartCounter.classList.remove('scale-100');
    cartCounter.classList.add('scale-0');
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartCounter();
  renderCart();
}

function updateQuantity(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  updateCartCounter();
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartEmptyState.classList.remove('hidden');
    cartItemsContainer.innerHTML = '';
    cartItemsContainer.appendChild(cartEmptyState);
    cartFooter.classList.add('hidden');
    return;
  }

  cartEmptyState.classList.add('hidden');
  cartFooter.classList.remove('hidden');

  cartItemsContainer.innerHTML = cart
    .map(
      (item, index) => `
        <div class="flex justify-between items-center bg-white/20 p-4 rounded-xl backdrop-blur-sm border border-white/30">
          <div class="flex-1">
            <h4 class="font-title-md text-body-lg">${item.name}</h4>
            <p class="text-primary font-label-bold">$${item.price.toFixed(2)}</p>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex items-center bg-white/50 rounded-full px-2">
              <button onclick="updateQuantity(${index}, -1)" class="w-8 h-8 flex items-center justify-center text-primary font-bold hover:scale-125 transition-transform">-</button>
              <span class="w-8 text-center font-label-bold">${item.quantity}</span>
              <button onclick="updateQuantity(${index}, 1)" class="w-8 h-8 flex items-center justify-center text-primary font-bold hover:scale-125 transition-transform">+</button>
            </div>
            <button onclick="removeFromCart(${index})" class="text-on-surface-variant/40 hover:text-error transition-colors">
              <span class="material-symbols-outlined text-[20px]">delete</span>
            </button>
          </div>
        </div>
      `
    )
    .join('');

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  cartTotalDisplay.innerText = `$${total.toFixed(2)}`;
}

function proceedToPay() {
  document.getElementById('checkout-modal').classList.remove('hidden');
  document.getElementById('checkout-modal').classList.add('flex');
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.add('hidden');
  document.getElementById('checkout-modal').classList.remove('flex');
}

function completePayment() {
  closeCheckout();
  toggleCart();
  cart = [];
  updateCartCounter();
  showToast('Payment Successful! Squad status confirmed. Enjoy your scoops!', 'verified');
}

function failedVerification() {
  showToast('ROMANCE DETECTED. Transaction blocked by the Platonic Protocol.', 'error');
}

function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById('theme-icon');
  if (html.classList.contains('dark')) {
    html.classList.remove('dark');
    icon.innerText = 'dark_mode';
  } else {
    html.classList.add('dark');
    icon.innerText = 'light_mode';
  }
}

const particleContainer = document.getElementById('particle-container');
const colors = ['#ae2f34', '#006a65', '#5952af', '#ff6b6b'];

function createParticle() {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  const size = Math.random() * 15 + 5;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.background = colors[Math.floor(Math.random() * colors.length)];
  particle.style.left = `${Math.random() * 100}vw`;
  particle.style.top = `${Math.random() * 100}vh`;

  const duration = Math.random() * 20 + 10;
  particle.animate(
    [
      { transform: 'translate(0, 0)', opacity: 0 },
      { transform: `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`, opacity: 0.3 },
      { transform: `translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px)`, opacity: 0 },
    ],
    {
      duration: duration * 1000,
      iterations: Infinity,
      easing: 'ease-in-out',
    }
  );

  particleContainer.appendChild(particle);
}

for (let i = 0; i < 20; i++) {
  createParticle();
}

const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

function toggleFavorite(btn) {
  btn.classList.toggle('active');
  const isLiked = btn.classList.contains('active');
  showToast(isLiked ? 'Added to your squad favorites!' : 'Removed from favorites', 'favorite');
}

function showToast(text, iconName = 'favorite') {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  const toastIcon = document.getElementById('toast-icon');

  toastText.innerText = text;
  toastIcon.innerText = iconName;

  toast.style.transform = 'translate(-50%, -20px)';
  setTimeout(() => {
    toast.style.transform = 'translate(-50%, 150px)';
  }, 2500);
}

const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTopBtn.style.transform = 'translateY(0)';
    backToTopBtn.style.opacity = '1';
  } else {
    backToTopBtn.style.transform = 'translateY(100px)';
    backToTopBtn.style.opacity = '0';
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('text-primary', 'font-bold', 'border-b-2', 'border-primary');
    link.classList.add('text-on-surface/80');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('text-primary', 'font-bold', 'border-b-2', 'border-primary');
    }
  });
});

window.addEventListener('DOMContentLoaded', () => {
  updateCartCounter();
});
