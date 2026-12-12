// Uloží položku do seznamu: se stejným klíčem ji přepíše, jinak přidá na konec
export function upsert(list, item, key) {
  const i = list.findIndex((x) => key(x) === key(item))
  return i === -1 ? [...list, item] : list.map((x, j) => (j === i ? item : x))
}
