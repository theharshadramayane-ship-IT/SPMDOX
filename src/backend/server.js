const express = require('express');
const session = require('express-session');
const path = require('path');
const { initSchema } = require('./db/schema');
const authRoutes = require('./routes/auth');
const repoRoutes = require('./routes/repos');
const gitRoutes = require('./routes/git');
const issueRoutes = require('./routes/issues');

// 1. Database schema initialize karo (app se pehle)
initSchema();

// 2. Express app banao
const app = express();

// 3. Middleware
app.use(express.json());
app.use(session({
  secret: 'spmdox-dev-secret',
  resave: false,
  saveUninitialized: false
}));

// 4. Routes mount karo
app.use('/api/auth', authRoutes);
app.use('/api/repos', repoRoutes);
app.use('/api/repos/:repoName/issues', issueRoutes);
app.use('/git', gitRoutes);

// 5. Health check + static frontend
app.get('/', (req, res) => res.json({ name: 'SPMDOX', status: 'ok' }));
app.use(express.static(path.join(__dirname, '../frontend')));

// 6. Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`SPMDOX running on http://localhost:${PORT}`));