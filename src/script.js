const taskForm = document.querySelector('[data-js-task-form]');
const addInput = document.querySelector('[data-js-task-add-input]');
const taskCount = document.querySelector('[data-js-task-count]');
const deleteAllButton = document.querySelector('[data-js-task-delete-all-btn]');
const taskList = document.querySelector('[data-js-task-list]');
const message = document.querySelector('[data-js-task-message]');

let taskIdCounter = 0;
let tasks = [];

function addTaskToDOM(task) {
    const newTask = document.createElement('li');
    newTask.classList.add('task__item');
    newTask.setAttribute('data-js-task-item', '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task__checkbox-input');
    checkbox.setAttribute('data-js-task-checkbox-input', '');
    checkbox.id = task.id;
    checkbox.checked = task.completed;

    const label = document.createElement('label');
    label.classList.add('task__checkbox-label');
    label.setAttribute('data-js-task-checkbox-label', '');
    label.setAttribute('for', checkbox.id);
    label.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.classList.add('task__delete-btn');
    deleteBtn.setAttribute('data-js-task-delete-btn', '');
    deleteBtn.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6L18 18" />
</svg>`;

    newTask.appendChild(checkbox);
    newTask.appendChild(label);
    newTask.appendChild(deleteBtn);
    taskList.appendChild(newTask);

    taskCount.textContent = taskList.children.length;
    deleteAllButton.classList.add('is-visible');
}

taskForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const text = addInput.value.trim();
    if (text === '') {
        message.textContent = 'You need to write something';
        setTimeout(() => {
            message.textContent = '';
        }, 3000);
        return;
    }

    taskIdCounter++;
    const newTask = {
        id: 'task-' + taskIdCounter,
        text,
        completed: false
    };

    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));

    addTaskToDOM(newTask);
    addInput.value = '';
})

addInput.addEventListener('input', function () {
    message.textContent = '';
})

deleteAllButton.addEventListener('click', function () {
    taskList.innerHTML = '';
    tasks = [];
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskCount.textContent = 0;
    deleteAllButton.classList.remove('is-visible');
});

taskList.addEventListener('click', function (event) {
    if (event.target.closest('.task__delete-btn')) {
        const itemToDelete = event.target.closest('li');
        const id = itemToDelete.querySelector('input').id;
        itemToDelete.classList.add('is-disappearing');

        setTimeout(() => {
            taskList.removeChild(itemToDelete);
            tasks = tasks.filter(task => task.id !== id);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            taskCount.textContent = taskList.children.length;
            if (taskList.children.length === 0) deleteAllButton.classList.remove('is-visible');
        }, 300);
    };
});

window.addEventListener('load', () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks') || []);
    tasks = savedTasks;
    tasks.forEach(task => {
        const numericId = parseInt(task.id.split('-')[1]);
        if (numericId > taskIdCounter) taskIdCounter = numericId;
        addTaskToDOM(task);
    });
})




