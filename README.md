# Weekly Planner (todo-app)

A weekly planner: the user picks a day (Monday to Sunday) and can **add, see, edit and delete** the tasks for that day.

| Part | Who | Tech | Folder |
|---|---|---|---|
| Database | Andy | MySQL | `database/` |
| Backend (API) | Andy | C# (ASP.NET Core Web API) | `backend/TodoApi` |
| Frontend | Friend | HTML, CSS, JavaScript | `frontend/` |

```
Frontend (page)  --->  API (C#)  --->  MySQL (db_todo)
```

The frontend never talks to MySQL. It only calls the API.

## API reference

Base address (when the backend runs on your own PC): `http://localhost:5041`

| Action | Method | URL | Body (JSON) | Answer |
|---|---|---|---|---|
| Get all days | GET | `/api/days` | none | list of days |
| Get all tasks | GET | `/api/tasks` | none | list of tasks |
| Get tasks of one day | GET | `/api/tasks?dayId=1` | none | list of tasks |
| Get one task | GET | `/api/tasks/5` | none | one task (404 if missing) |
| Add a task | POST | `/api/tasks` | `{ "title": "Buy milk", "daysId": 2 }` | `201` + the new task |
| Edit a task | PUT | `/api/tasks/5` | `{ "title": "Buy milk", "isDone": true, "daysId": 2 }` | `204` (no content) |
| Delete a task | DELETE | `/api/tasks/5` | none | `204` (no content) |

`dayId` / `daysId` goes from `1` (Monday) to `7` (Sunday). Any other value gives `400`.

### Data shapes (field names are camelCase)

A day:

```json
{ "daysId": 1, "name": "Monday" }
```

A task:

```json
{
  "taskId": 1,
  "title": "Study C#",
  "isDone": false,
  "createdAt": "2026-12-08T13:38:21",
  "userId": 1,
  "daysId": 1
}
```

Use exactly these names in JavaScript (`task.isDone`, not `task.Is_Done`).

### Example call from JavaScript

```js
// Get Monday's tasks
const response = await fetch("http://localhost:5041/api/tasks?dayId=1");
const tasks = await response.json();

// Add a task
await fetch("http://localhost:5041/api/tasks", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Buy milk", daysId: 2 })
});
```

CORS is already enabled in the API, so a page opened from any address can call it.

## Run the backend on your own PC

You need: **MySQL** + **MySQL Workbench**, the **.NET 10 SDK**, and **Visual Studio** (or VS Code).

1. **Clone** the repo with GitHub Desktop.
2. In MySQL Workbench, open `database/db_todo.sql` and run it (lightning icon). It creates `db_todo` with the 7 days, a test user and 3 example tasks.
3. Open `backend/TodoApi/TodoApi.csproj` in Visual Studio.
4. Right-click the project, then **Manage User Secrets**, and paste (with **your own** MySQL password):

   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "Server=localhost;Port=3306;Database=db_todo;User=root;Password=YOUR_PASSWORD;"
     }
   }
   ```

5. Press the green play button. Keep the black window open.
6. Test in your browser: `http://localhost:5041/api/days` should show the 7 days.

If Visual Studio shows another port than `5041`, use that port everywhere.

Never write your password in a file that goes to GitHub. The repo is public.

## Rules for working together on Git

- Andy works in `backend/` and `database/`. The frontend developer works in `frontend/`. This avoids conflicts.
- Click **Fetch origin** and **Pull origin** in GitHub Desktop before you start working.
- Commit small changes with a clear message, then **Push origin**.

## Version 1 scope

- Pick a day, then add, edit (title and done / not done) and delete tasks.
- No login yet. The API uses the test user (`UserID` 1).

## Version 2 ideas

Login and registration (each user sees only their own tasks), specific dates instead of days of the week.
