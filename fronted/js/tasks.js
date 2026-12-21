const API = 'http://localhost:5041/api';

export const STATUS = {
    PENDING: 'pending',
    COMPLETED: 'completed',
    IGNORED: 'ignored'
};

// The notebook: a copy of the tasks that are in the database.
let cache = [];

// Sends a request to the API and returns the answer (if there is one).
async function callApi(path, method = 'GET', body = null) {

    const options = {
        method,
        headers: { 'Content-Type': 'application/json' }
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(API + path, options);

    if (!response.ok) {
        throw new Error("Erreur de l'API (code " + response.status + ').');
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// Converts a task from the API into the shape the rest of the app uses.
function fromApi(t) {
    return {
        id: String(t.taskId),
        title: t.title,
        priority: t.priority,
        reminder: t.reminder,
        status: t.status,
        daysId: t.daysId
    };
}

// Loads all the tasks from the API into the notebook.
export async function loadTasks() {
    const data = await callApi('/tasks');
    cache = data.map(fromApi);
}

export function allTasks() {
    return cache;
}

export async function addTask(title, priority = false, reminder = false) {

    title = title.trim();

    if (!title) {
        throw new Error('Saisis une tâche.');
    }

    await callApi('/tasks', 'POST', {
        title,
        priority: Boolean(priority),
        reminder: Boolean(reminder),
        status: STATUS.PENDING
    });

    await loadTasks();
}

export async function updateTask(id, changes) {

    const task = cache.find(t => t.id === id);

    if (!task) {
        return false;
    }

    const updated = { ...task };

    if (typeof changes.title === 'string') {

        const title = changes.title.trim();

        if (!title) {
            throw new Error('Le titre ne peut pas être vide.');
        }

        updated.title = title;
    }

    if (typeof changes.priority === 'boolean') {
        updated.priority = changes.priority;
    }

    if (typeof changes.reminder === 'boolean') {
        updated.reminder = changes.reminder;
    }

    if (Object.values(STATUS).includes(changes.status)) {
        updated.status = changes.status;
    }

    await callApi('/tasks/' + id, 'PUT', {
        title: updated.title,
        priority: updated.priority,
        reminder: updated.reminder,
        status: updated.status,
        daysId: updated.daysId
    });

    await loadTasks();

    return true;
}

export async function deleteTask(id) {

    await callApi('/tasks/' + id, 'DELETE');

    await loadTasks();
}

export function stats() {

    return {
        all: cache.length,

        pending: cache.filter(
            t => t.status === STATUS.PENDING
        ).length,

        completed: cache.filter(
            t => t.status === STATUS.COMPLETED
        ).length,

        ignored: cache.filter(
            t => t.status === STATUS.IGNORED
        ).length
    };
}