export const filmChannels = [
  ['odd-world', 'ODD LITTLE WORLD'],
  ['hush', 'hushandwonder']
];

export function filmChannel(project) {
  if (project.filmChannel !== undefined) return project.filmChannel;
  if (project.id.startsWith('owner-hush-')) return 'hush';
  if (project.id.startsWith('owner-film-')) return 'odd-world';
  return '';
}
