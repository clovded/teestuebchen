import { writeFileSync } from 'node:fs'
import { parseIngredients, TEAS_2026 } from './teas-2026.mjs'

// Testbewertungen, bewusst mit Edge Cases:
// - Dreifach-Gleichstand an der Spitze (Tag 3/9/24, je 5.0)
// - 0-Sterne-Wertung, die zugleich der globale Flop ist (Tag 23)
// - Mehrere "Name nicht akkurat"-Fälle, davon einer klar der schlimmste (Tag 19),
//   ein anderer deutlich besser bewertet (Tag 21) -> testet Sortierung, nicht nur Existenz
const RATINGS = [
  [4, 4, true, true, true, 'Weihnachtlich und würzig, toller Start'],
  [3, 3, false, true, false, 'Eher ein Bauch-Beruhiger als ein Gefühl'],
  [5, 5, false, true, true, 'Perfekte Guten-Nacht-Mischung'],
  [4, 3, true, true, true, ''],
  [2, 3, false, false, false, 'Hat mir keine große Freude gebracht'],
  [5, 4, true, true, true, 'Schmeckt wie Glühwein ohne Alkohol'],
  [3, 4, false, false, true, ''],
  [3, 2, false, false, true, 'Sehr dezent, fast geschmacklos'],
  [5, 5, true, true, true, 'Schmeckt wirklich nach Lebkuchen!'],
  [4, 4, false, true, true, ''],
  [1, 2, false, false, true, 'Leider nicht meins'],
  [4, 3, false, true, true, ''],
  [4, 4, false, true, true, ''],
  [3, 3, false, false, true, ''],
  [3, 4, false, true, true, ''],
  [4, 4, true, true, true, ''],
  [3, 3, false, false, true, ''],
  [5, 4, true, true, true, 'Weihnachten im Becher'],
  [2, 2, false, false, false, 'Von Gelassenheit hab ich nichts gemerkt'],
  [4, 4, false, true, true, ''],
  [4, 3, false, true, false, "Nett, aber 'Liebe' ist übertrieben"],
  [4, 5, false, true, true, 'Schön cremig und würzig'],
  [0, 1, false, false, true, 'Leider keine ruhige Stunde für meinen Gaumen'],
  [5, 5, true, true, true, 'Perfekter Jahresabschluss!'],
]

const days = TEAS_2026.map(({ name, ingredientsRaw }, i) => {
  const [taste, scent, christmasFeeling, wouldBuyAgain, accurateName, comment] = RATINGS[i]
  return {
    day: i + 1,
    teaName: name,
    ingredients: parseIngredients(ingredientsRaw),
    review: {
      taste,
      scent,
      christmasFeeling,
      wouldBuyAgain,
      accurateName,
      comment,
      updatedAt: new Date(2026, 11, i + 1, 19, 30).toISOString(),
    },
  }
})

const data = {
  meta: { year: 2026, updatedAt: new Date(2026, 11, 24, 19, 30).toISOString() },
  days,
}

writeFileSync(
  new URL('../src/data/reviews.sample.json', import.meta.url),
  JSON.stringify(data, null, 2) + '\n',
)
