import { allTasks, updateTask, deleteTask, STATUS } from './tasks.js';

const labels = {
    pending: 'En attente',
    completed: 'Accomplie',
    ignored: 'Ignorée'
};

export function renderStats() {

    const data = {
        all: allTasks().length,

        ...Object.fromEntries(
            Object.values(STATUS).map(
                s => [
                    s,
                    allTasks().filter(t => t.status === s).length
                ]
            )
        )
    };

    document.querySelectorAll('[data-count]').forEach(el => {

        el.textContent = data[el.dataset.count] ?? 0;

    });
}


function button(text, action, id, extra = '') {

    const b = document.createElement('button');

    b.type = 'button';

    b.className = 'btn btn-outline btn-small ' + extra;

    b.textContent = text;

    b.dataset.action = action;

    b.dataset.id = id;

    return b;
}


export function renderList(element, filter = 'all') {

    if (!element) {
        return;
    }

    const tasks = allTasks().filter(
        t =>
            filter === 'all' ||
            filter === 'priority' &&
            t.priority &&
            t.status === STATUS.PENDING ||
            filter === 'reminder' &&
            t.reminder &&
            t.status === STATUS.PENDING ||
            t.status === filter
    );

    element.replaceChildren();

    if (!tasks.length) {

        const empty = document.createElement('li');

        empty.className = 'empty';

        empty.textContent = 'Aucune tâche dans cette section.';

        element.append(empty);

        return;
    }

    for (const task of tasks) {

        const li = document.createElement('li');

        li.className = 'task ' + task.status;


        const check = document.createElement('input');

        check.type = 'checkbox';

        check.checked = task.status === STATUS.COMPLETED;

        check.setAttribute(
            'aria-label',
            'Marquer comme accomplie : ' + task.title
        );

        check.addEventListener('change', async () => {

            try {

                await updateTask(task.id, {
                    status: check.checked
                        ? STATUS.COMPLETED
                        : STATUS.PENDING
                });

            } catch (err) {

                alert(err.message);

            }

            refresh();

        });


        const text = document.createElement('span');

        text.className = 'task-text';

        text.textContent = task.title;


        const badges = document.createElement('span');

        badges.className = 'badge';

        badges.textContent =
            labels[task.status] +
            (task.priority ? ' ★' : '') +
            (task.reminder ? ' • Rappel' : '');


        const actions = document.createElement('div');

        actions.className = 'task-actions';

        actions.append(
            button('Modifier', 'edit', task.id),

            button(
                task.priority ? '★' : '☆',
                'priority',
                task.id
            ),

            button(
                task.reminder ? 'Retirer rappel' : 'Rappel',
                'reminder',
                task.id
            )
        );


        if (task.status !== STATUS.IGNORED) {

            actions.append(
                button('Ignorer', 'ignore', task.id)
            );

        } else {

            actions.append(
                button('Réactiver', 'restore', task.id)
            );

        }


        actions.append(
            button(
                'Supprimer',
                'delete',
                task.id,
                'btn-danger'
            )
        );


        li.append(
            check,
            text,
            badges,
            actions
        );

        element.append(li);
    }
}


export function refresh() {

    document.querySelectorAll('[data-task-list]').forEach(el => {

        renderList(el, el.dataset.taskList);

    });

    renderStats();
}


export function setupTaskActions() {

    document.addEventListener('click', async e => {

        const b = e.target.closest('button[data-action]');

        if (!b) {
            return;
        }

        const id = b.dataset.id;

        const task = allTasks().find(t => t.id === id);

        if (!task) {
            return;
        }

        try {

            switch (b.dataset.action) {

                case 'edit': {

                    const title = prompt(
                        'Modifier la tâche :',
                        task.title
                    );

                    if (title === null) {
                        return;
                    }

                    if (!title.trim()) {

                        alert('Le titre ne peut pas être vide.');

                        return;
                    }

                    await updateTask(id, { title });

                    break;
                }


                case 'priority':

                    await updateTask(id, {
                        priority: !task.priority
                    });

                    break;


                case 'reminder':

                    await updateTask(id, {
                        reminder: !task.reminder
                    });

                    break;


                case 'ignore':

                    await updateTask(id, {
                        status: STATUS.IGNORED
                    });

                    break;


                case 'restore':

                    await updateTask(id, {
                        status: STATUS.PENDING
                    });

                    break;


                case 'delete':

                    if (!confirm('Supprimer cette tâche ?')) {
                        return;
                    }

                    await deleteTask(id);

                    break;
            }

        } catch (err) {

            alert(err.message);

        }

        refresh();

    });
}