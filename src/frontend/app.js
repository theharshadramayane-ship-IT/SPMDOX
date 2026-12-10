const api = (path, opts = {}) =>
  fetch(`/api${path}`, { headers: { 'Content-Type': 'application/json' }, ...opts })
    .then(r => r.json());

async function register() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  console.log(await api('/auth/register', { method: 'POST', body: JSON.stringify({ username, password }) }));
}

async function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  console.log(await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }));
  loadRepos();
}

async function createRepo() {
  const name = document.getElementById('repo-name').value;
  await api('/repos', { method: 'POST', body: JSON.stringify({ name }) });
  loadRepos();
}

async function loadRepos() {
  const repos = await api('/repos');
  const list = document.getElementById('repo-list');
  list.innerHTML = '';
  if (Array.isArray(repos)) repos.forEach(r => {
    const li = document.createElement('li');
    li.textContent = r.name;
    list.appendChild(li);
  });
}