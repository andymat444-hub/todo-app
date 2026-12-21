# Weekly Planner (todo-app)

A to-do list app: the user can **add, see, edit, delete** tasks, mark them as completed or ignored, and flag them with a priority star or a reminder.

| Part | Who | Tech | Folder |
|---|---|---|---|
| Database | Andy | MySQL | `database/` |
| Backend (API) | Andy | C# (ASP.NET Core Web API) | `backend/TodoApi` |
| Frontend | Friend | HTML, CSS, JavaScript | `fronted/` |

```
Frontend (page)  --->  API (C#)  --->  MySQL (db_todo)
```

The frontend never talks to MySQL. It only calls the API (see `fronted/js/tasks.js`).

## API reference

Base address (when the backend runs on your own PC): `http://localhost:5041`

| Action | Method | URL | Body (JSON) | Answer |
|---|---|---|---|---|
| Get all days | GET | `/api/days` | none | list of days |
| Get all tasks | GET | `/api/tasks` | none | list of tasks (newest first) |
| Filter tasks | GET | `/api/tasks?status=pending` or `?dayId=1` | none | list of tasks |
| Get one task | GET | `/api/tasks/5` | none | one task (404 if missing) |
| Add a task | POST | `/api/tasks` | `{ "title": "Buy milk", "priority": true, "reminder": false, "status": "pending" }` | `201` + the new task |
| Edit a task | PUT | `/api/tasks/5` | `{ "title": "Buy milk", "priority": false, "reminder": true, "status": "completed", "daysId": null }` | `204` (no content) |
| Delete a task | DELETE | `/api/tasks/5` | none | `204` (no content) |

Rules checked by the API (it answers `400` with a message if they are broken):

- `title` cannot be empty.
- `status` must be `pending`, `completed` or `ignored`.
- `daysId` is optional (`null`). If it is given, it must be between `1` (Monday) and `7` (Sunday).

### Data shapes (field names are camelCase)

A task:

```json
{
  "taskId": 1,
  "title": "Study C#",
  "priority": true,
  "reminder": false,
  "status": "pending",
  "createdAt": "2026-12-08T13:38:21",
  "userId": 1,
  "daysId": 1
}
```

A day:

```json
{ "daysId": 1, "name": "Monday" }
```

## Run the backend on your own PC

You need: **MySQL** + **MySQL Workbench**, the **.NET 10 SDK**, and **Visual Studio**.

1. **Clone** the repo with GitHub Desktop.
2. In MySQL Workbench, open `database/db_todo.sql` and run it (lightning icon). It creates `db_todo` with the 7 days, a test user and 3 example tasks.
3. Open `backend/TodoApi/TodoApi.slnx` in Visual Studio.
4. Right-click the project, then **Manage User Secrets**, and paste (with **your own** MySQL password):

   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "Server=localhost;Port=3306;Database=db_todo;User=root;Password=YOUR_PASSWORD;"
     }
   }
   ```

5. Press the green play button. Keep the black window open.
6. Test in your browser: `http://localhost:5041/api/tasks` should show the example tasks.

If Visual Studio shows another port than `5041`, change the `API` address at the top of `fronted/js/tasks.js`.

Never write your password in a file that goes to GitHub. The repo is public.

## Run the frontend

The JavaScript uses `import`, so the page must be served by a local web server (double-clicking `index.html` does not work).

- With VS Code: open the `fronted` folder and use the **Live Server** extension (port 5501 is already set in `fronted/.vscode/settings.json`).
- Or in a command window inside the `fronted` folder: `python -m http.server 5501`

Then open `http://localhost:5501/index.html`. The API must be running.

CORS is already enabled in the API, so the page can call it from port 5501.

## Rules for working together on Git

- Andy works in `backend/` and `database/`. The frontend developer works in `fronted/`. If you need to change a file in the other person's folder, tell them first.
- Click **Fetch origin** and **Pull origin** in GitHub Desktop before you start working.
- Commit small changes with a clear message, then **Push origin**.

## Version 1 scope

- Add, edit (title, priority, reminder), complete, ignore and delete tasks.
- The note on the page is saved in the browser only (not in the database).
- No login yet. The API uses the test user (`UserID` 1).

## Version 2 ideas

Login and registration (each user sees only their own tasks), a day-of-the-week picker, saving the note in the database.