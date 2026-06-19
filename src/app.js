import {
  getEmptyData,
  loadData,
  isStorageAvailable,
  createTodoList,
  createTodoItem,
  deleteTodoList,
  updateTodoList,
  updateTodoItem,
  toggleTodoItemCompletion,
  deleteTodoItem,
  getListItems,
} from './storage.js';

const elements = {
  newListTitle: document.getElementById('new-list-title'),
  createListBtn: document.getElementById('create-list-btn'),
  todoLists: document.getElementById('todo-lists'),
  activeListTitle: document.getElementById('active-list-title'),
  activeListMeta: document.getElementById('active-list-meta'),
  renameListBtn: document.getElementById('rename-list-btn'),
  deleteListBtn: document.getElementById('delete-list-btn'),
  newItemTitle: document.getElementById('new-item-title'),
  newItemDescription: document.getElementById('new-item-description'),
  addItemBtn: document.getElementById('add-item-btn'),
  todoItems: document.getElementById('todo-items'),
  emptyState: document.getElementById('empty-state'),
  listError: document.getElementById('list-error'),
  itemError: document.getElementById('item-error'),
  globalError: document.getElementById('global-error'),
};

const state = {
  data: getEmptyData(),
  activeListId: null,
};

function clearFormErrors() {
  elements.listError.textContent = '';
  elements.itemError.textContent = '';
}

function showFormError(field, message) {
  field.textContent = message;
}

function showGlobalError(message) {
  if (elements.globalError) {
    elements.globalError.textContent = message;
  }
}

function clearGlobalError() {
  if (elements.globalError) {
    elements.globalError.textContent = '';
  }
}

function handleActionError(error) {
  console.error(error);
  showGlobalError('Unable to save your changes. Please refresh and try again.');
}

function render() {
  elements.todoLists.innerHTML = '';
  state.data.lists.forEach((list) => {
    const item = document.createElement('li');
    item.className = 'list-item';

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = list.title;
    button.dataset.listId = list.id;
    button.className = list.id === state.activeListId ? 'active' : '';
    button.setAttribute('aria-label', `Select list ${list.title}`);
    button.setAttribute('aria-pressed', list.id === state.activeListId ? 'true' : 'false');
    button.addEventListener('click', () => {
      state.activeListId = list.id;
      render();
    });

    item.appendChild(button);
    elements.todoLists.appendChild(item);
  });

  const activeList = state.data.lists.find((list) => list.id === state.activeListId);
  const items = activeList ? getListItems(activeList.id, state.data) : [];

  if (activeList) {
    elements.activeListTitle.textContent = activeList.title;
    elements.activeListMeta.textContent = `Items: ${items.length}`;
    elements.renameListBtn.disabled = false;
    elements.deleteListBtn.disabled = false;
    elements.newItemTitle.disabled = false;
    elements.newItemDescription.disabled = false;
    elements.addItemBtn.disabled = false;
  } else {
    elements.activeListTitle.textContent = 'Select or create a todo list';
    elements.activeListMeta.textContent = 'Your tasks will appear here when a list is selected.';
    elements.renameListBtn.disabled = true;
    elements.deleteListBtn.disabled = true;
    elements.newItemTitle.disabled = true;
    elements.newItemDescription.disabled = true;
    elements.addItemBtn.disabled = true;
  }

  elements.todoItems.innerHTML = '';
  if (items.length === 0) {
    elements.emptyState.style.display = 'block';
  } else {
    elements.emptyState.style.display = 'none';
    items.forEach((item) => {
      const listItem = document.createElement('li');
      listItem.className = 'item-row';

      const itemDetails = document.createElement('div');
      itemDetails.className = 'item-details';

      const rowHeader = document.createElement('div');
      rowHeader.className = 'item-row-header';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = `item-checkbox-${item.id}`;
      checkbox.checked = Boolean(item.completed);
      checkbox.className = 'item-checkbox';
      checkbox.addEventListener('change', () => {
        toggleTodoItemCompletion(item.id, checkbox.checked, state.data);
        render();
      });

      const itemTitle = document.createElement('span');
      itemTitle.className = 'item-title';
      itemTitle.textContent = item.title;
      if (item.completed) {
        itemTitle.classList.add('completed');
      }

      const checkboxLabel = document.createElement('label');
      checkboxLabel.className = 'item-checkbox-label';
      checkboxLabel.htmlFor = checkbox.id;
      checkboxLabel.appendChild(checkbox);
      checkboxLabel.appendChild(itemTitle);

      rowHeader.appendChild(checkboxLabel);
      itemDetails.appendChild(rowHeader);

      if (item.description) {
        const itemDescription = document.createElement('div');
        itemDescription.className = 'item-description';
        itemDescription.textContent = item.description;
        itemDetails.appendChild(itemDescription);
      }

      const actions = document.createElement('div');
      actions.className = 'item-actions';

      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.textContent = 'Edit';
      editButton.className = 'secondary-button';
      editButton.setAttribute('aria-label', `Edit item ${item.title}`);
      editButton.addEventListener('click', () => {
        const newTitle = window.prompt('Edit item title', item.title);
        if (newTitle === null) {
          return;
        }

        const trimmedTitle = newTitle.trim();
        if (!trimmedTitle) {
          window.alert('Item title cannot be empty.');
          return;
        }

        const newDescription = window.prompt('Edit item description', item.description || '');
        if (newDescription === null) {
          return;
        }

        updateTodoItem(item.id, { title: trimmedTitle, description: newDescription.trim() }, state.data);
        render();
      });

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.textContent = 'Delete';
      deleteButton.className = 'danger-button';
      deleteButton.setAttribute('aria-label', `Delete item ${item.title}`);
      deleteButton.addEventListener('click', () => {
        const confirmed = window.confirm('Delete this item?');
        if (!confirmed) {
          return;
        }
        deleteTodoItem(item.id, state.data);
        render();
      });

      actions.appendChild(editButton);
      actions.appendChild(deleteButton);
      listItem.appendChild(itemDetails);
      listItem.appendChild(actions);
      elements.todoItems.appendChild(listItem);
    });
  }
}

function showUnsupportedMessage() {
  elements.activeListTitle.textContent = 'Browser storage unavailable';
  elements.activeListMeta.textContent = 'The app requires localStorage support to function correctly.';
  elements.createListBtn.disabled = true;
  elements.newListTitle.disabled = true;
  elements.deleteListBtn.disabled = true;
  elements.newItemTitle.disabled = true;
  elements.newItemDescription.disabled = true;
  elements.addItemBtn.disabled = true;
  elements.todoLists.innerHTML = '';
  elements.todoItems.innerHTML = '';
  elements.emptyState.textContent = 'Enable localStorage or use a supported browser to run this app.';
  elements.emptyState.style.display = 'block';
}

function initializeEventListeners() {
  elements.newListTitle.addEventListener('input', () => {
    if (elements.listError.textContent) {
      elements.listError.textContent = '';
    }
    clearGlobalError();
  });

  elements.newItemTitle.addEventListener('input', () => {
    if (elements.itemError.textContent) {
      elements.itemError.textContent = '';
    }
    clearGlobalError();
  });

  elements.newItemDescription.addEventListener('input', clearGlobalError);

  elements.createListBtn.addEventListener('click', () => {
    const title = elements.newListTitle.value.trim();
    if (!title) {
      showFormError(elements.listError, 'List name cannot be empty.');
      elements.newListTitle.focus();
      return;
    }

    clearFormErrors();
    clearGlobalError();

    try {
      const newList = createTodoList(title, state.data);
      state.activeListId = newList.id;
      elements.newListTitle.value = '';
      render();
    } catch (error) {
      handleActionError(error);
    }
  });

  elements.renameListBtn.addEventListener('click', () => {
    if (!state.activeListId) {
      return;
    }

    const activeList = state.data.lists.find((list) => list.id === state.activeListId);
    if (!activeList) {
      return;
    }

    const newTitle = window.prompt('Rename list', activeList.title);
    if (newTitle === null) {
      return;
    }

    const trimmedTitle = newTitle.trim();
    if (!trimmedTitle) {
      window.alert('List name cannot be empty.');
      return;
    }

    updateTodoList(activeList.id, { title: trimmedTitle }, state.data);
    render();
  });

  elements.deleteListBtn.addEventListener('click', () => {
    if (!state.activeListId) {
      return;
    }

    deleteTodoList(state.activeListId, state.data);
    state.activeListId = null;
    render();
  });

  elements.addItemBtn.addEventListener('click', () => {
    if (!state.activeListId) {
      return;
    }

    const title = elements.newItemTitle.value.trim();
    const description = elements.newItemDescription.value.trim();
    if (!title) {
      showFormError(elements.itemError, 'Item title cannot be empty.');
      elements.newItemTitle.focus();
      return;
    }

    clearFormErrors();
    clearGlobalError();

    try {
      createTodoItem(state.activeListId, title, description, state.data);
      elements.newItemTitle.value = '';
      elements.newItemDescription.value = '';
      render();
    } catch (error) {
      handleActionError(error);
    }
  });
}

function init() {
  if (!isStorageAvailable()) {
    showUnsupportedMessage();
    return;
  }

  state.data = loadData();
  if (state.data.lists.length > 0) {
    state.activeListId = state.data.lists[0].id;
  }

  initializeEventListeners();
  render();
}

init();
