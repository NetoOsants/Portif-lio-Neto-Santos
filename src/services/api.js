export async function fetchRepositories(signal) {
  const response = await fetch('https://api.github.com/users/NetoOsants/repos?sort=updated&per_page=6',{signal});
  if (!response.ok) throw new Error('GitHub respondeu com status ' + response.status);
  return response.json();
}