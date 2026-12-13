const freshness = 5 * 60 * 1000;
let cached;

export async function fetchRepositories(signal) {
  if (cached && Date.now() < cached.until) return cached.repos;
  const response = await fetch('https://api.github.com/users/NetoOsants/repos?sort=updated&per_page=12',{signal});
  if (!response.ok) throw new Error('GitHub respondeu com status ' + response.status);
  const repos = await response.json();
  if (!Array.isArray(repos)) throw new Error('Lista de repositórios inválida.');
  const visible = repos.filter(repo =>
    typeof repo?.name === 'string' &&
    !/sistema[-_ ]bancario/i.test(repo.name) &&
    repo.html_url?.startsWith('https://github.com/NetoOsants/')
  ).slice(0,6);
  if (!signal?.aborted) cached = {repos:visible, until:Date.now() + freshness};
  return visible;
}