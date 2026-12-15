const PERCENTAGE_PREFIX = /^(\d+(?:\.\d+)?)\s*%\s*/

export function parseIngredients(ingredientsRaw) {
  return ingredientsRaw
    .split(',')
    .map((part) => {
      const trimmed = part.trim()
      const percentage = trimmed.match(PERCENTAGE_PREFIX)
      const name = trimmed.replace(PERCENTAGE_PREFIX, '').toLowerCase()
      return percentage ? `${percentage[1]}% ${name}` : name
    })
    .filter(Boolean)
}
