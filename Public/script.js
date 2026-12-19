const API_URL = '/tasks';

// Fetch and display all tasks
async function getTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();

        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';

        // Update dashboard summary
        document.getElementById('totalTasks').textContent = tasks.length;

        document.getElementById('pendingTasks').textContent =
            tasks.filter(task =>
                String(task.status || 'Pending').toLowerCase() === 'pending'
            ).length;

        document.getElementById('completedTasks').textContent =
            tasks.filter(task =>
                String(task.status || '').toLowerCase() === 'completed'
            ).length;

        // Display task cards
        tasks.forEach(task => {
            const card = document.createElement('div');
            card.className = 'col-md-6 mb-3';

            const statusClass =
                String(task.status || 'Pending').toLowerCase() === 'completed'
                    ? 'completed'
                    : 'pending';

            card.innerHTML = `
                <div class="card p-4 h-100">

                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <h5 class="mb-0">${escapeHTML(task.title)}</h5>

                        <span class="task-status ${statusClass}">
                            ${escapeHTML(task.status || 'Pending')}
                        </span>
                    </div>

                    <p class="mb-4">
                        ${escapeHTML(task.description || 'No description provided.')}
                    </p>

                    <div class="d-flex gap-2 mt-auto">
                        <button class="btn btn-warning btn-sm"
                            onclick="editTask(${task.id})">
                            Edit
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteTask(${task.id})">
                            Delete
                        </button>
                    </div>

                </div>
            `;

            taskList.appendChild(card);
        });

    } catch (error) {
        console.log('Error fetching tasks:', error);
    }
}

// Safely display user-entered text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

// Add a new task
async function addTask() {
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;

    if (!title.trim()) {
        alert('Please enter a task title!');
        return;
    }

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, description })
    });

    if (response.ok) {
        alert('Task added successfully!');
        document.getElementById('title').value = '';
        document.getElementById('description').value = '';
        getTasks();
    } else {
        alert('Could not add task.');
    }
}

// Edit an existing task
async function editTask(id) {
    const title = prompt('Enter updated task title:');

    if (title === null || !title.trim()) return;

    const description = prompt('Enter updated description:');
    if (description === null) return;

    const status = prompt('Enter status: Pending or Completed');

    if (status === null) return;

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, description, status })
    });

    if (response.ok) {
        alert('Task updated successfully!');
        getTasks();
    } else {
        alert('Could not update task.');
    }
}

// Delete a task
async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (response.ok) {
        alert('Task deleted successfully!');
        getTasks();
    } else {
        alert('Could not delete task.');
    }
}

// Load tasks when the page opens
getTasks();