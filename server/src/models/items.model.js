// In-memory storage: the data lives only while the server is running
const items = [
  {
    id: 1,
    title: 'Black backpack with laptop charger',
    category: 'bags',
    location: 'Library, 2nd floor',
    contact: '+7 700 000 00 01',
    type: 'lost',
    status: 'open',
    createdAt: '2026-12-20T09:15:00.000Z',
  },
  {
    id: 2,
    title: 'Keys with a red keychain',
    category: 'keys',
    location: 'Canteen, near the entrance',
    contact: '+7 700 000 00 02',
    type: 'found',
    status: 'open',
    createdAt: '2026-12-21T12:40:00.000Z',
  },
  {
    id: 3,
    title: 'Student ID card',
    category: 'documents',
    location: 'Block C1, room 1.3',
    contact: '+7 700 000 00 03',
    type: 'found',
    status: 'returned',
    createdAt: '2026-12-22T08:05:00.000Z',
  },
  {
    id: 4,
    title: 'White wireless earbuds in a case',
    category: 'electronics',
    location: 'Gym locker room',
    contact: '+7 700 000 00 04',
    type: 'lost',
    status: 'open',
    createdAt: '2026-12-23T16:30:00.000Z',
  },
  {
    id: 5,
    title: 'Grey hoodie, size M',
    category: 'clothing',
    location: 'Coworking zone, 1st floor',
    contact: '+7 700 000 00 05',
    type: 'found',
    status: 'open',
    createdAt: '2026-12-24T11:00:00.000Z',
  },
];

// Returns items that match every filter that was given
export function findAll({ type, category, status, search } = {}) {
  let result = items;

  if (type) {
    result = result.filter((item) => item.type === type);
  }
  if (status) {
    result = result.filter((item) => item.status === status);
  }
  if (category) {
    const value = String(category).toLowerCase();
    result = result.filter((item) => item.category.toLowerCase() === value);
  }
  if (search) {
    const text = String(search).toLowerCase();
    result = result.filter(
      (item) =>
        item.title.toLowerCase().includes(text) ||
        item.location.toLowerCase().includes(text)
    );
  }

  return result;
}

// Returns one item or undefined if there is no item with this id
export function findById(id) {
  return items.find((item) => item.id === id);
}

export function remove(id) {
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }

  items.splice(index, 1);
  return true;
}

let nextId = items.length + 1;

export function create(data) {
  const item = {
    id: nextId,
    ...data,
    status: data.status ?? 'open',
    createdAt: new Date().toISOString(),
  };

  nextId += 1;
  items.push(item);
  return item;
}

export function update(id, data) {
  const item = findById(id);

  if (!item) {
    return undefined;
  }

  return Object.assign(item, data);
}
