import { writeFileSync } from 'node:fs'
import { parseIngredients, TEAS_2026 } from './teas-2026.mjs'

const days = TEAS_2026.map(({ name, ingredientsRaw }, i) => ({
  day: i + 1,
  teaName: name,
  ingredients: parseIngredients(ingredientsRaw),
  review: null,
}))

const data = {
  meta: { year: 2026, updatedAt: new Date().toISOString() },
  days,
}

writeFileSync(new URL('../src/data/reviews.json', import.meta.url), JSON.stringify(data, null, 2) + '\n')
