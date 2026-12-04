function find<T extends { id: string }>(items: T[], id: string): T | undefined;
function find<T extends { id: string }>(items: T[], ids: string[]): T[];
function find<T extends { id: string }>(
  items: T[],
  idOrIds: string | string[],
): T | T[] | undefined {
  if (Array.isArray(idOrIds)) {
    return items.filter((item) => idOrIds.includes(item.id));
  }
  return items.find((item) => item.id === idOrIds);
}
