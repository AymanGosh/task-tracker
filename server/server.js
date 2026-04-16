const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = 5000;

// ─────────────────────────────────────────
// MIDDLEWARE
// ─────────────────────────────────────────

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// ─────────────────────────────────────────
// ROUTES
// "Any request that starts with /api/tasks
//  goes to the taskRoutes file."
// ─────────────────────────────────────────

app.use('/api/tasks', taskRoutes);

// ─────────────────────────────────────────
// START THE SERVER
// ─────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
