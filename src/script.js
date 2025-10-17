const task = document.querySelector('[data-js-task]');
const taskForm = document.querySelector('[data-js-task-form]');
const addInput = document.querySelector('[data-js-task-add-input]');
const taskCount = document.querySelector('[data-js-task-count]');
const deleteAllButton = document.querySelector('[data-js-task-delete-all-btn]');
const taskList = document.querySelector('[data-js-task-list]');
const taskItem = document.querySelectorAll('[data-js-task-item]');
const checkboxInput = document.querySelectorAll('[data-js-task-checkbox-input]');
const checkboxLabel = document.querySelectorAll('[data-js-task-checkbox-label]');
const message = document.querySelector('[data-js-task-message]');

let taskIdCounter = 0;
// let tasks = [];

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


    const newTask = document.createElement('li');
    newTask.classList.add('task__item');
    newTask.setAttribute('data-js-task-item', '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task__checkbox-input');
    checkbox.setAttribute('data-js-task-checkbox-input', '');

    taskIdCounter++;
    const uniqueId = 'task-' + taskIdCounter;
    checkbox.id = uniqueId;

    const label = document.createElement('label');
    label.classList.add('task__checkbox-label');
    label.setAttribute('data-js-task-checkbox-label', '');
    label.setAttribute('for', checkbox.id);
    label.textContent = text;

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

    addInput.value = '';

    taskCount.textContent = taskList.children.length;

    deleteAllButton.classList.add('is-visible');
})

addInput.addEventListener('input', function () {
    message.textContent = '';
})

deleteAllButton.addEventListener('click', function (event) {
    taskList.innerHTML = '';
    taskCount.textContent = 0;
    deleteAllButton.classList.remove('is-visible');
})

taskList.addEventListener('click', function (event) {
    if (event.target.closest('.task__delete-btn')) {
        const itemToDelete = event.target.closest('li');
        itemToDelete.classList.add('is-disappearing');

        setTimeout(() => {
            taskList.removeChild(itemToDelete);
            if (taskList.children.length === 0) {
                deleteAllButton.classList.remove('is-visible');
            }
            taskCount.textContent = taskList.children.length;
        }, 300);
    };
});

/* window.addEventListener('load', () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks') || []);
    tasks = savedTasks;
    savedTasks.forEach(taskText => addTaskToDom(taskText));
})

function addTaskToDom(text) {
    const newTask = document.createElement('li');
    newTask.classList.add('task__item');
    newTask.setAttribute('data-js-task-item', '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task__checkbox-input');
    checkbox.setAttribute('data-js-task-checkbox-input', '');

    taskIdCounter++;
    const uniqueId = 'task-' + taskIdCounter;
    checkbox.id = uniqueId;
} */


