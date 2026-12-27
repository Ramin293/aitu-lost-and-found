const API_URL = '/api/items';

const list = document.querySelector('#items');
const message = document.querySelector('#message');

// One place for every call to the server.
// If the server answers with an error, its message is thrown as an Error.
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  // 204 No Content has no body to read
  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }

  return data;
}

function showMessage(text, type = 'error') {
  message.textContent = text;
  message.className = `message message-${type}`;
  message.hidden = false;
  message.scrollIntoView({ block: 'nearest' });
}

function hideMessage() {
  message.hidden = true;
}

// Small helper: textContent keeps user text as plain text, never as HTML
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createItemCard(item) {
  const card = createElement('li', 'item');

  const badges = createElement('div', 'item-badges');
  badges.append(
    createElement('span', `badge badge-${item.type}`, item.type === 'lost' ? 'Lost' : 'Found'),
    createElement('span', `badge badge-${item.status}`, item.status === 'returned' ? 'Returned' : 'Open')
  );

  const date = new Date(item.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });

  card.append(
    badges,
    createElement('h3', 'item-title', item.title),
    createElement('p', 'item-meta', `${item.category} · ${item.location} · ${date}`),
    createElement('p', 'item-contact', `Contact: ${item.contact}`)
  );

  const nextStatus = item.status === 'open' ? 'returned' : 'open';
  const actions = createElement('div', 'item-actions');
  actions.append(
    createButton('Edit', () => startEdit(item)),
    createButton(item.status === 'open' ? 'Returned' : 'Reopen', () => changeStatus(item.id, nextStatus)),
    createButton('Delete', () => deleteItem(item.id))
  );
  card.append(actions);

  return card;
}

function createButton(text, onClick) {
  const button = createElement('button', 'button-small', text);
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}

async function changeStatus(id, status) {
  hideMessage();

  try {
    await request(`${API_URL}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    showMessage('Status updated', 'success');
  } catch (error) {
    showMessage(error.message);
  }

  loadItems();
}

async function deleteItem(id) {
  hideMessage();

  try {
    await request(`${API_URL}/${id}`, { method: 'DELETE' });
    showMessage('Item deleted', 'success');
  } catch (error) {
    showMessage(error.message);
  }

  loadItems();
}

function renderItems(items) {
  list.innerHTML = '';

  if (items.length === 0) {
    list.append(createElement('li', 'empty', 'No items found'));
    return;
  }

  for (const item of items) {
    list.append(createItemCard(item));
  }
}

// Filters

const filters = {
  search: document.querySelector('#search'),
  type: document.querySelector('#filter-type'),
  category: document.querySelector('#filter-category'),
  status: document.querySelector('#filter-status'),
};

// Turns the filled filters into "?type=found&search=keys"
function buildQuery() {
  const params = new URLSearchParams();

  for (const [name, input] of Object.entries(filters)) {
    const value = input.value.trim();
    if (value) params.set(name, value);
  }

  const query = params.toString();
  return query ? `?${query}` : '';
}

async function loadItems() {
  try {
    const items = await request(API_URL + buildQuery());
    renderItems(items);
  } catch (error) {
    showMessage(error.message);
  }
}

filters.search.addEventListener('input', loadItems);
filters.type.addEventListener('change', loadItems);
filters.category.addEventListener('change', loadItems);
filters.status.addEventListener('change', loadItems);

// Create form

const form = document.querySelector('#item-form');
const formTitle = document.querySelector('#form-title');
const submitButton = document.querySelector('#submit-button');
const cancelButton = document.querySelector('#cancel-button');

let editingId = null;

function startEdit(item) {
  hideMessage();
  editingId = item.id;

  for (const name of ['type', 'title', 'category', 'location', 'contact']) {
    form.elements[name].value = item[name];
  }

  formTitle.textContent = 'Edit item';
  submitButton.textContent = 'Save';
  cancelButton.hidden = false;
  form.elements.title.focus();
}

function stopEdit() {
  editingId = null;
  form.reset();
  formTitle.textContent = 'Post an item';
  submitButton.textContent = 'Publish';
  cancelButton.hidden = true;
}

cancelButton.addEventListener('click', stopEdit);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();

  // { type, title, category, location, contact } from the form fields
  const data = Object.fromEntries(new FormData(form));
  submitButton.disabled = true;

  try {
    if (editingId === null) {
      await request(API_URL, { method: 'POST', body: JSON.stringify(data) });
      showMessage('Item published', 'success');
    } else {
      await request(`${API_URL}/${editingId}`, { method: 'PATCH', body: JSON.stringify(data) });
      showMessage('Item updated', 'success');
    }
    stopEdit();
  } catch (error) {
    showMessage(error.message);
  }

  submitButton.disabled = false;

  loadItems();
});

loadItems();
