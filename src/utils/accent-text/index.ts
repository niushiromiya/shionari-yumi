// Words wrapped in asterisks are the accented ones: "Karena ia *iru* ke gunung"
export function splitAccent(value: string) {
  return value
    .split('*')
    .map((text, index) => ({ id: index, text, accent: index % 2 === 1 }))
    .filter((part) => part.text !== '')
}
