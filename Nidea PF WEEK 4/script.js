let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'all'; // 'all', 'completed', 'pending'

const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');
const emptyStateMessage = document.getElementById('emptyStateMessage');
const taskCounter = document.getElementById('taskCounter');
const filterTasks = document.getElementById('filterTasks');

// Update task counter
function updateTaskCounter() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    taskCounter.textContent = `Total Tasks: ${total} | Completed: ${completed} | Pending: ${pending}`;
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add task
function addTask(taskContent) {
    const newTask = {
        text: taskContent,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
}

// Render tasks
function renderTasks() {
    taskList.innerHTML = '';
    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true; // 'all'
    });

    if (filteredTasks.length === 0) {
        emptyStateMessage.style.display = 'block';
    } else {
        emptyStateMessage.style.display = 'none';
    }

    // 1-second loading effect
    setTimeout(() => {
        filteredTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.textContent = task.text;
            li.dataset.index = index;

            if (task.completed) {
                li.classList.add('completed');
            }

            const deleteBtn = document.createElement('span');
            deleteBtn.textContent = 'Delete';
            deleteBtn.classList.add('delete-btn');

            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
        updateTaskCounter();
    }, 1000);
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Toggle completion
function toggleCompletion(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Event Listeners
addTaskButton.addEventListener('click', function () {
    const taskContent = taskInput.value.trim();

    if (taskContent) {
        addTask(taskContent);
        taskInput.value = '';
    }
});

taskList.addEventListener('click', function (e) {
    const li = e.target.closest('li');
    if (!li) return;

    const index = li.dataset.index;

    if (e.target.classList.contains('delete-btn')) {
        deleteTask(index);
    } else {
        toggleCompletion(index);
    }
});

filterTasks.addEventListener('change', function () {
    filter = filterTasks.value;
    renderTasks();
});

renderTasks();


/* Reflection Questions:

Reflection Questions:

1. How does your application manage state?

My application uses an array called tasks to manage the state. Each task is an object with properties like text (the description of the task) and completed (a boolean to indicate whether the task is done or not). Whenever something changes in the tasks (like adding, deleting, or toggling a task), we update the tasks array and then re-render the task list to reflect those changes.

2. Why is renderTasks() necessary after updating the array?

renderTasks() is necessary because it updates the user interface (UI) to match what’s in the tasks array. After any change to the array, such as adding a new task, deleting one, or marking one as complete, we need to call renderTasks() so that the UI displays the most current list of tasks. Without this, the changes would only happen in the array, but not be shown on the screen.

3. What is event delegation and why is it efficient?

Event delegation is when you add a single event listener to a parent element, like the <ul> tag in this case, instead of adding an event listener to each individual child (like each <li>). When an event happens on a child element, it "bubbles up" to the parent, and the parent’s event listener handles it.

It’s efficient because:

 - You don’t need to add a separate listener for every task, which reduces the number of event listeners the browser has to track.

 - It makes the code easier to manage, especially if you add or remove tasks dynamically, because you don’t need to add new event listeners for each new task.

 - It’s better for performance, especially when you have a lot of items in a list.

4. What happens if you manipulate the DOM but not the state?

If you change the DOM (like marking a task as complete visually) but don’t update the state (the tasks array), the changes will be lost the next time the task list is rendered. The state is the source of truth, so if it's not updated, the UI will show outdated or incorrect information. For example, if you mark a task as completed in the UI, but don’t change the completed property in the array, the next time you render the list, it’ll forget that the task was completed, and the task will look like it hasn’t been done.

*/