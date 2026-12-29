// The shopper's phone is remembered in this browser only, so every page can say what fits.
const phone = {
  get() {
    try {
      return localStorage.getItem('phone') || '';
    } catch {
      return '';
    }
  },
  set(model) {
    try {
      localStorage.setItem('phone', model);
    } catch {
      // Private browsing: the choice lasts for this page only.
    }
  },
};

const FILTER = 'filter.v.option.model';
const models = (element) => (element.dataset.models ? element.dataset.models.split('|') : []);
const hasOption = (select, value) => [...select.options].some((option) => option.value === value);

// A filter in the address wins, even an empty one ("Any phone"); otherwise the remembered phone applies.
// It is never saved from the address, so a shared link cannot choose someone's phone for them.
const currentPhone = () => new URLSearchParams(location.search).get(FILTER) ?? phone.get();

function showFit(root = document) {
  const saved = currentPhone();
  for (const card of root.querySelectorAll('.card[data-models]')) {
    const fits = models(card).includes(saved);
    const line = card.querySelector('[data-fit]');
    line.hidden = !saved || !card.dataset.models;
    line.classList.toggle('fit--no', !fits);
    line.lastElementChild.textContent = document.body.dataset[fits ? 'fits' : 'noFit'].replace('[phone]', saved);
  }
}

// Homepage and collection phone pickers
for (const form of document.querySelectorAll('[data-phone-form]')) {
  const select = form.elements[FILTER];
  const start = form.hasAttribute('data-auto') ? currentPhone() : phone.get();
  if (start && hasOption(select, start)) select.value = start;

  select.addEventListener('change', () => {
    phone.set(select.value);
    showFit();
  });
  if (form.hasAttribute('data-auto')) form.addEventListener('change', () => form.requestSubmit());
}

// Shopify only applies the phone filter if it is switched on in the Search & Discovery app,
// so cases that do not fit are also hidden here.
const results = document.querySelector('[data-results]');
const wanted = currentPhone();
if (results && wanted) {
  let shown = 0;
  for (const card of results.querySelectorAll('.card')) {
    const fits = !card.dataset.models || models(card).includes(wanted);
    card.hidden = !fits;
    if (fits) shown += 1;
  }
  const empty = document.querySelector('[data-no-results]');
  empty.hidden = shown > 0;
  if (results.children.length) empty.firstElementChild.textContent = empty.dataset.noResults.replace('[phone]', wanted);
  for (const link of document.querySelectorAll('.pagination a, [data-no-results] a')) {
    const url = new URL(link.href);
    url.searchParams.set(FILTER, wanted);
    link.href = url;
  }
}

// Product page
const buy = document.querySelector('[data-buy]');
const modelSelect = buy?.querySelector('[data-model-select]');
if (modelSelect) {
  const remembered = buy.querySelector('[data-remembered]');
  const missing = buy.querySelector('[data-missing]');
  const saved = phone.get();
  const match = [...modelSelect.options].find((option) => option.dataset.model === saved && !option.disabled);

  if (saved && match) {
    modelSelect.value = match.value;
    remembered.hidden = false;
  } else if (saved) {
    const other = [...document.querySelectorAll('[data-case-type]:not([aria-current])')].find((link) =>
      models(link).includes(saved),
    );
    missing.textContent = (other ? missing.dataset.other.replace('[type]', other.dataset.caseType) : missing.dataset.none)
      .replaceAll('[phone]', saved);
    missing.hidden = false;
  }

  modelSelect.addEventListener('change', () => {
    const option = modelSelect.selectedOptions[0];
    phone.set(option.dataset.model || '');
    remembered.hidden = true;
    missing.hidden = true;
    showFit();
  });
}

document.addEventListener('click', (event) => {
  const step = event.target.closest('[data-step]');
  if (step) {
    const input = step.parentElement.querySelector('input');
    const before = input.value;
    if (step.dataset.step === 'up') input.stepUp();
    else input.stepDown();
    if (input.value !== before) input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const thumb = event.target.closest('[data-photo]');
  if (thumb) {
    const track = document.querySelector('[data-photos]');
    track.scrollTo({ left: track.clientWidth * thumb.dataset.photo });
  }

  const pick = event.target.closest('[data-pick-phone]');
  if (pick) phone.set(pick.dataset.pickPhone);
});

const photos = document.querySelector('[data-photos]');
photos?.addEventListener('scroll', () => {
  const current = Math.round(photos.scrollLeft / photos.clientWidth);
  for (const thumb of document.querySelectorAll('[data-photo]')) {
    thumb.setAttribute('aria-current', Number(thumb.dataset.photo) === current);
  }
});

// Basket: save quantity changes straight away
document.querySelector('[data-basket]')?.addEventListener('change', (event) => {
  if (event.target.name === 'updates[]') event.currentTarget.requestSubmit(event.currentTarget.elements.update);
});

// Suggestions load after the page, from Shopify's own recommendations
const related = document.querySelector('[data-related]');
if (related) {
  fetch(related.dataset.related)
    .then((response) => (response.ok ? response.text() : ''))
    .then((html) => {
      const fresh = new DOMParser().parseFromString(html, 'text/html').querySelector('[data-related]');
      if (!fresh?.children.length) return;
      related.replaceChildren(...fresh.children);
      showFit(related);
    })
    .catch(() => {});
}

showFit();
