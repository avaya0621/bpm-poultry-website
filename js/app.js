'use strict';

/*
  BPM PHASE 1 — STATIC CATALOGUE
  Edit the products array to replace the illustrative catalogue entries.
  Contact form is demonstration-only in this phase; it does not submit to a server.
*/
const STORE_NAME = 'BPM';
const CONTACT_EMAIL = 'patelpoultryandveterinarysolut@gmail.com'; // Replace with BPM's real enquiry email in a later step.

const products = [
  { id: 1, name: 'Broiler Pre-Starter Feed', category: 'Poultry Feed', description: 'A catalogue placeholder for early-stage broiler feed options.', icon: '🌾', art: 'feed-art', flag: 'Feed range', details: 'Illustrative listing only. Confirm the actual brand, feed specification, formulation, pack size, availability and suitability with BPM before purchase.' },
  { id: 2, name: 'Broiler Starter / Grower Feed', category: 'Poultry Feed', description: 'Feed category for growing broiler flocks.', icon: '🌽', art: 'feed-art', flag: 'Feed range', details: 'Illustrative listing only. Actual product specifications and feeding directions must come from the manufacturer label and relevant poultry nutrition professional.' },
  { id: 3, name: 'Layer Feed', category: 'Poultry Feed', description: 'Catalogue entry for layer poultry feed requirements.', icon: '🥚', art: 'feed-art', flag: 'Feed range', details: 'Illustrative listing only. Confirm the product formulation, bird-stage suitability, pack size and availability with BPM.' },
  { id: 4, name: 'Poultry Vaccine Range', category: 'Vaccines', description: 'Enquire about poultry vaccine products and availability.', icon: '✚', art: 'vaccine-art', flag: 'Veterinary', details: 'This is a category-level placeholder, not a specific vaccine recommendation. Vaccine selection, storage, handling and administration must follow the approved product label, applicable rules and qualified veterinary advice.' },
  { id: 5, name: 'Vitamin & Mineral Supplements', category: 'Nutrition & Supplements', description: 'A catalogue placeholder for poultry nutrition supplements.', icon: '⚗', art: 'nutrition-art', flag: 'Nutrition', details: 'Illustrative listing only. Confirm composition, approved use, directions, pack size and suitability from the actual product label and an appropriate professional.' },
  { id: 6, name: 'Electrolyte & Nutrition Support', category: 'Nutrition & Supplements', description: 'Enquire about nutrition-support product options.', icon: '💧', art: 'nutrition-art', flag: 'Nutrition', details: 'Illustrative listing only. No treatment or performance claim is made. Use products only according to manufacturer instructions and professional guidance.' },
  { id: 7, name: 'Farm Hygiene Products', category: 'Farm Hygiene', description: 'Farm hygiene and biosecurity product category.', icon: '🧴', art: 'hygiene-art', flag: 'Farm care', details: 'Illustrative category entry. Confirm active ingredients, intended use, safety instructions, dilution and handling directions from the product label.' },
  { id: 8, name: 'Poultry Farm Care Essentials', category: 'Farm Hygiene', description: 'General farm-care supplies and hygiene essentials.', icon: '🏡', art: 'general-art', flag: 'Farm care', details: 'Illustrative listing only. Actual product list, specifications and availability will be added after BPM confirms its catalogue.' }
];

const state = { category: 'All', search: '', sort: 'featured' };
const productGrid = document.querySelector('#productGrid');
const emptyState = document.querySelector('#emptyState');
const resultsMessage = document.querySelector('#resultsMessage');
const productModal = document.querySelector('#productModal');
const modalBackdrop = document.querySelector('#modalBackdrop');
const toast = document.querySelector('#toast');
let toastTimer;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function getVisibleProducts() {
  const term = state.search.toLowerCase();
  const visible = products.filter((product) => {
    const categoryMatch = state.category === 'All' || product.category === state.category;
    const searchable = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return categoryMatch && searchable.includes(term);
  });
  if (state.sort === 'name') visible.sort((a, b) => a.name.localeCompare(b.name));
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-art ${product.art}">
        <span class="product-flag">${escapeHtml(product.flag)}</span>
        <span class="art-symbol" aria-hidden="true">${product.icon}</span>
      </div>
      <div class="product-info">
        <p class="product-category">${escapeHtml(product.category)}</p>
        <h3 class="product-name">${escapeHtml(product.name)}</h3>
        <p class="product-description">${escapeHtml(product.description)}</p>
        <div class="product-bottom"><span class="enquiry-label">Price on enquiry</span><button class="product-action" data-action="details" data-id="${product.id}">View details <span aria-hidden="true">↗</span></button></div>
      </div>
    </article>`).join('');

  const categoryLabel = state.category === 'All' ? 'all categories' : state.category;
  const searchLabel = state.search ? ` matching “${state.search}”` : '';
  resultsMessage.textContent = `Showing ${visible.length} ${visible.length === 1 ? 'item' : 'items'} in ${categoryLabel}${searchLabel}`;
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
  updateFilterButtons();
}

function updateFilterButtons() {
  document.querySelectorAll('[data-filter]').forEach((button) => {
    const selected = button.dataset.filter === state.category;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function setCategory(category) {
  state.category = category;
  state.search = '';
  document.querySelector('#searchInput').value = '';
  renderProducts();
  document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2700);
}

function openProductDetails(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  document.querySelector('#modalCategory').textContent = product.category;
  document.querySelector('#modalTitle').textContent = product.name;
  document.querySelector('#modalDescription').textContent = product.description;
  document.querySelector('#modalDisclaimer').textContent = product.details;
  document.querySelector('#modalArt').className = `modal-art ${product.art}`;
  document.querySelector('#modalArt span').textContent = product.icon;
  const enquireButton = document.querySelector('#modalEnquireButton');
  enquireButton.href = `#contact`;
  enquireButton.dataset.productName = product.name;
  productModal.setAttribute('aria-hidden', 'false');
  productModal.removeAttribute('inert');
  modalBackdrop.hidden = false;
  document.body.classList.add('modal-open');
  document.querySelector('#closeModalButton').focus();
}

function closeProductDetails() {
  productModal.setAttribute('aria-hidden', 'true');
  productModal.setAttribute('inert', '');
  modalBackdrop.hidden = true;
  document.body.classList.remove('modal-open');
}

// Catalogue interactions.
productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="details"]');
  if (button) openProductDetails(Number(button.dataset.id));
});

document.querySelector('#filterRow').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) setCategory(button.dataset.filter);
});

document.querySelectorAll('[data-category], [data-nav-category]').forEach((element) => {
  element.addEventListener('click', (event) => {
    event.preventDefault();
    setCategory(element.dataset.category || element.dataset.navCategory);
    document.querySelector('#mainNav').classList.remove('open');
    document.querySelector('#mobileMenuButton').setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#searchForm').addEventListener('submit', (event) => {
  event.preventDefault();
  state.search = document.querySelector('#searchInput').value.trim();
  state.category = 'All';
  renderProducts();
  document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('#searchInput').addEventListener('input', (event) => {
  state.search = event.target.value.trim();
  state.category = 'All';
  renderProducts();
});

document.querySelector('#sortSelect').addEventListener('change', (event) => {
  state.sort = event.target.value;
  renderProducts();
});

document.querySelector('#clearFiltersButton').addEventListener('click', () => {
  state.category = 'All';
  state.search = '';
  document.querySelector('#searchInput').value = '';
  renderProducts();
});

document.querySelector('#closeModalButton').addEventListener('click', closeProductDetails);
modalBackdrop.addEventListener('click', closeProductDetails);
document.querySelector('#modalEnquireButton').addEventListener('click', () => {
  const itemName = document.querySelector('#modalEnquireButton').dataset.productName || '';
  closeProductDetails();
  document.querySelector('#customerInterest').value = products.find((item) => item.name === itemName)?.category || '';
  document.querySelector('#customerMessage').value = itemName ? `I would like to enquire about ${itemName}.` : '';
});

document.querySelector('#mobileMenuButton').addEventListener('click', () => {
  const nav = document.querySelector('#mainNav');
  const isOpen = nav.classList.toggle('open');
  document.querySelector('#mobileMenuButton').setAttribute('aria-expanded', String(isOpen));
});

// Phase 1 contact form: validates locally, then prepares an email only if the real address is configured.
document.querySelector('#contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const fields = {
    name: document.querySelector('#customerName').value.trim(),
    phone: document.querySelector('#customerPhone').value.trim(),
    farm: document.querySelector('#farmName').value.trim(),
    location: document.querySelector('#customerLocation').value.trim(),
    interest: document.querySelector('#customerInterest').value,
    message: document.querySelector('#customerMessage').value.trim()
  };
  const body = [
    `Name: ${fields.name}`,
    `Mobile: ${fields.phone}`,
    `Farm / Business: ${fields.farm || 'Not provided'}`,
    `District / Location: ${fields.location || 'Not provided'}`,
    `Interested in: ${fields.interest}`,
    `Requirement: ${fields.message || 'Not provided'}`
  ].join('\n');

  if (CONTACT_EMAIL === 'patelpoultryandveterinarysolut@gmail.com') {
    document.querySelector('#formStatus').textContent = 'Form validated successfully. Add BPM’s real email in js/app.js to enable email hand-off. No details were sent.';
    showToast('Enquiry form validated — email not configured yet.');
    return;
  }

  const mailto = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${encodeURIComponent('BPM website enquiry: ' + fields.interest)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  document.querySelector('#formStatus').textContent = 'Your email application should open with the enquiry details. Please review and send it.';
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && productModal.getAttribute('aria-hidden') === 'false') closeProductDetails();
});

document.querySelector('#currentYear').textContent = new Date().getFullYear();
renderProducts();
