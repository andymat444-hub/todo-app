/* ==========================================
   1. IMPORTATION DES FONCTIONS
========================================== */

// Importation des fonctions permettant d'ajouter et de charger les tâches
import { addTask, loadTasks } from './tasks.js';

// Importation des fonctions de gestion des notes
import { getNote, saveNote } from './storage.js';

// Importation des fonctions de gestion de l'interface
import { refresh, setupTaskActions } from './ui.js';


/* ==========================================
   2. INITIALISATION DE L'APPLICATION
========================================== */

// Initialisation des actions sur les tâches
setupTaskActions();

// Charge les tâches depuis l'API, puis actualise l'affichage
async function init() {

    try {

        await loadTasks();

    } catch (err) {

        const notice = document.querySelector('#notice');

        if (notice) {
            notice.textContent = "Impossible de joindre l'API. Vérifie qu'elle est lancée.";
        }

    }

    refresh();
}

init();


/* ==========================================
   3. RÉCUPÉRATION DU FORMULAIRE
========================================== */

const form = document.querySelector('#task-form');


/* ==========================================
   4. GESTION DE L'AJOUT DES TÂCHES
========================================== */

// Vérifier si le formulaire existe
if (form) {

    // Écouter l'événement de soumission du formulaire
    form.addEventListener('submit', async e => {

        // Empêcher le rechargement automatique de la page
        e.preventDefault();

        // Récupérer le titre de la tâche
        const title = form.elements.namedItem('title').value;

        // Vérifier si la tâche est prioritaire
        const priority = form.elements.namedItem('priority').checked;

        const reminder = form.elements.namedItem('reminder').checked;
        const notice = document.querySelector('#notice');

        try {
            await addTask(title, priority, reminder);
            form.reset();

            notice.textContent = 'Tâche ajoutée !';
            refresh();

        } catch (err) {
            notice.textContent = err.message;

        }

    });

}


/* ==========================================
   5. NOTE (reste enregistrée dans le navigateur)
========================================== */

const note = document.querySelector('#note');


if (note) {

    note.value = getNote();
    note.addEventListener('input', () => {
        saveNote(note.value);

    });

}