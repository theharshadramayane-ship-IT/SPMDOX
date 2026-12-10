const express = require('express');
const session = require('express-session');
const { initSchema } = require('./db/schema');
const authRoutes = require('./routes/auth');
const repoRoutes = require('./routes/repos');
const gitRoutes = require('./routes/git');
const issueRoutes = require('./routes/issues');
app.use('/api/repos/:repoName/issues', issueRoutes);
app.use('/git', gitRoutes);

initSchema();

const app = express();
app.use(express.json());
app.use(session({
  secret: 'spmdox-dev-secret',
  resave: false,
  saveUninitialized: false
}));

app.use('/api/auth', authRoutes);
app.use('/api/repos', repoRoutes);

app.get('/', (req, res) => res.json({ name: 'SPMDOX', status: 'ok' }));
app.use(express.static(require('path').join(__dirname, '../frontend')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`SPMDOX running on http://localhost:${PORT}`));