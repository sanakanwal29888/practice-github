Script.js

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', loadTasks);

// Get elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Add task when button is clicked
addBtn.addEventListener('click', addTask);

// Add task when Enter key is pressed
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create task object
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Save to localStorage and display
    saveTaskToLocal(task);
    displayTask(task);
    
    // Clear input
    taskInput.value = '';
}

// Function to display a single task in the UI
function displayTask(task) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.setAttribute('data-id', task.id);

    const taskSpan = document.createElement('span');
    taskSpan.className = 'task-text';
    if (task.completed) {
        taskSpan.classList.add('completed');
    }
    taskSpan.textContent = task.text;

    // Toggle complete on click
    taskSpan.addEventListener('click', function() {
        toggleComplete(task.id);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', function() {
        deleteTask(task.id);
    });

    li.appendChild(taskSpan);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

// Save task to localStorage
function saveTaskToLocal(task) {
    let tasks = getTasksFromLocal();
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Get all tasks from localStorage
function getTasksFromLocal() {
    let tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
}

// Load all tasks when page loads
function loadTasks() {
    const tasks = getTasksFromLocal();
    taskList.innerHTML = '';
    if (tasks.length === 0) {
        const emptyMsg = document.createElement('li');
        emptyMsg.className = 'empty-message';
        emptyMsg.textContent = 'No tasks yet. Add one above!';
        taskList.appendChild(emptyMsg);
    } else {
        tasks.forEach(task => displayTask(task));
    }
}

// Toggle complete status
function toggleComplete(taskId) {
    let tasks = getTasksFromLocal();
    const taskIndex = tasks.findIndex(task => task.id == taskId);
    if (taskIndex !== -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        
        // Re-render the list
        loadTasks();
    }
}

// Delete a task
function deleteTask(taskId) {
    let tasks = getTasksFromLocal();
    tasks = tasks.filter(task => task.id != taskId);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    loadTasks();
}