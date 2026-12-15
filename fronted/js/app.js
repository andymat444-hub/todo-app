/* ==========================================
   1. IMPORTATION DES FONCTIONS
========================================== */

// Importation de la fonction permettant d'ajouter une tâche
import { addTask } from './tasks.js';

// Importation des fonctions de gestion des notes
import { getNote, saveNote } from './storage.js';

// Importation des fonctions de gestion de l'interface
import { refresh, setupTaskActions } from './ui.js';


/* ==========================================
   2. INITIALISATION DE L'APPLICATION
========================================== */

// Initialisation des actions sur les tâches
setupTaskActions();

// Actualisation de l'affichage
refresh();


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
    form.addEventListener('submit', e => {

        // Empêcher le rechargement automatique de la page
        e.preventDefault();

        // Récupérer le titre de la tâche
        const title = form.elements.namedItem('title').value;

        // Vérifier si la tâche est prioritaire
        const priority = form.elements.namedItem('priority').checked;

        const reminder = form.elements.namedItem('reminder').checked;
        const notice = document.querySelector('#notice');

        try {
            addTask(title, priority, reminder);
            form.reset();

            notice.textContent = 'Tâche ajoutée !';
            refresh();

        } catch (err) {
            notice.textContent = err.message;

        }

    });

}



const note = document.querySelector('#note');


if (note) {

    note.value = getNote();
    note.addEventListener('input', () => {
        saveNote(note.value);

    });

}

window.addEventListener('storage', refresh);