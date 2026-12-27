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

  return card;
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

async function loadItems() {
  try {
    const items = await request(API_URL);
    renderItems(items);
  } catch (error) {
    showMessage(error.message);
  }
}

loadItems();
