export async function fetchRepositories(signal) {
  const response = await fetch('https://api.github.com/users/NetoOsants/repos?sort=updated&per_page=12',{signal});
  if (!response.ok) throw new Error('GitHub respondeu com status ' + response.status);
  const repos = await response.json();
  return repos.filter(repo => !/sistema[-_ ]bancario/i.test(repo.name)).slice(0,6);
}