const STORAGE_KEY = 'todoapp:data';

export function getEmptyData() {
  return {
    lists: [],
    items: [],
  };
}

function createId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export function isStorageAvailable() {
  try {
    const testKey = '__todoapp_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    return false;
  }
}

export function loadData() {
  if (!isStorageAvailable()) {
    return getEmptyData();
  }

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return getEmptyData();
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      lists: Array.isArray(parsed.lists) ? parsed.lists : [],
      items: Array.isArray(parsed.items) ? parsed.items : [],
    };
  } catch (error) {
    return getEmptyData();
  }
}

export function saveData(data) {
  if (!isStorageAvailable()) {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getListItems(listId, data) {
  return data.items.filter((item) => item.listId === listId);
}

export function createTodoList(title, data) {
  const list = {
    id: createId('list'),
    title,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  data.lists.push(list);
  saveData(data);
  return list;
}

export function deleteTodoList(listId, data) {
  data.lists = data.lists.filter((list) => list.id !== listId);
  data.items = data.items.filter((item) => item.listId !== listId);
  saveData(data);
}

export function updateTodoList(listId, updates, data) {
  const list = data.lists.find((entry) => entry.id === listId);
  if (!list) {
    return null;
  }
  Object.assign(list, updates, { updatedAt: new Date().toISOString() });
  saveData(data);
  return list;
}

export function createTodoItem(listId, title, description, data) {
  const item = {
    id: createId('item'),
    listId,
    title,
    description,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  data.items.push(item);
  saveData(data);
  return item;
}

export function updateTodoItem(itemId, updates, data) {
  const item = data.items.find((entry) => entry.id === itemId);
  if (!item) {
    return null;
  }
  Object.assign(item, updates, { updatedAt: new Date().toISOString() });
  saveData(data);
  return item;
}

export function toggleTodoItemCompletion(itemId, completed, data) {
  const item = data.items.find((entry) => entry.id === itemId);
  if (!item) {
    return null;
  }
  item.completed = completed;
  item.updatedAt = new Date().toISOString();
  saveData(data);
  return item;
}

export function deleteTodoItem(itemId, data) {
  data.items = data.items.filter((entry) => entry.id !== itemId);
  saveData(data);
}
