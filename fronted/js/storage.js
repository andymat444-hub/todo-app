const TASK_KEY = 'todo-list.tasks.v1';
const NOTE_KEY = 'todo-list.note.v1';

export function getTasks() {
    try {
        const value = JSON.parse(localStorage.getItem(TASK_KEY) || '[]');

        return Array.isArray(value) ? value : [];

    } catch {
        return [];
    }
}

export function saveTasks(tasks) {
    localStorage.setItem(TASK_KEY, JSON.stringify(tasks));
}

export function getNote() {
    return localStorage.getItem(NOTE_KEY) || '';
}

export function saveNote(note) {
    localStorage.setItem(NOTE_KEY, note);
}