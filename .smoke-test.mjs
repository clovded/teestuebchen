import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage()
const timings = []
page.on('requestfinished', async (req) => {
  const res = await req.response()
  const timing = req.timing()
  timings.push({
    url: req.url().replace('https://', '').slice(0, 70),
    status: res ? res.status() : null,
    ttfb: Math.round(timing.responseStart),
    total: Math.round(timing.responseEnd),
  })
})
const start = Date.now()
await page.goto('https://clovded.github.io/teestuebchen/', { waitUntil: 'load' })
console.log('window load event after (ms):', Date.now() - start)
await page.waitForTimeout(1500)
console.log('--- requests ---')
for (const t of timings) console.log(t.status, t.total + 'ms', t.url)
await browser.close()
