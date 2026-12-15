import { getTasks, saveTasks } from './storage.js';

export const STATUS = {
    PENDING: 'pending',
    COMPLETED: 'completed',
    IGNORED: 'ignored'
};

export function allTasks() {
    return getTasks();
}

export function addTask(title, priority = false, reminder = false) {

    title = title.trim();

    if (!title) {
        throw new Error('Saisis une tâche.');
    }

    const tasks = getTasks();

    const task = {
        id: crypto.randomUUID(),
        title,
        priority: Boolean(priority),
        reminder: Boolean(reminder),
        status: STATUS.PENDING
    };

    tasks.unshift(task);

    saveTasks(tasks);

    return task;
}

export function updateTask(id, changes) {

    const tasks = getTasks();

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return false;
    }

    if (typeof changes.title === 'string') {

        const title = changes.title.trim();

        if (!title) {
            throw new Error('Le titre ne peut pas être vide.');
        }

        task.title = title;
    }

    if (typeof changes.priority === 'boolean') {
        task.priority = changes.priority;
    }

    if (typeof changes.reminder === 'boolean') {
        task.reminder = changes.reminder;
    }

    if (Object.values(STATUS).includes(changes.status)) {
        task.status = changes.status;
    }

    saveTasks(tasks);

    return true;
}

export function deleteTask(id) {

    const tasks = getTasks();

    saveTasks(tasks.filter(t => t.id !== id));
}

export function stats() {

    const tasks = getTasks();

    return {
        all: tasks.length,

        pending: tasks.filter(
            t => t.status === STATUS.PENDING
        ).length,

        completed: tasks.filter(
            t => t.status === STATUS.COMPLETED
        ).length,

        ignored: tasks.filter(
            t => t.status === STATUS.IGNORED
        ).length
    };
}