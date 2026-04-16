const Database = require('better-sqlite3');

// This creates (or opens) a file called tasks.db in the server folder.
// If the file doesn't exist yet, SQLite creates it automatically.
const db = new Database('tasks.db');

// Create the tasks table if it doesn't exist yet.
// This runs every time the server starts — it's safe because of
// "IF NOT EXISTS". It won't wipe your data on restart.
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    text      TEXT    NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0
  )
`);

module.exports = db;
