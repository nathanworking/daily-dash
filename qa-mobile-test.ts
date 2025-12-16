import { chromium } from 'playwright'

const BASE_URL = 'http://localhost:3001'

async function runMobileTest() {
  console.log('Testing mobile viewport after fixes...\n')

  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: { width: 375, height: 667 },
  })
  const page = await context.newPage()

  // Login first
  await page.goto(`${BASE_URL}/login`)
  await page.fill('input[type="password"]', 'dailydash2024')
  await page.click('button[type="submit"]')
  await page.waitForURL('**/today', { timeout: 5000 })

  // Create a dashboard
  const createBtn = page.locator('text=Create Dashboard')
  if ((await createBtn.count()) > 0) {
    await createBtn.click()
    await page.waitForSelector('textarea', { timeout: 5000 })
    await page.click('text=Sample Template')
    await page.waitForTimeout(500)
    await page.click('text=Save Dashboard')
    await page.waitForTimeout(1000)
  }

  // Take mobile screenshot
  await page.screenshot({ path: 'qa-screenshots/11-mobile-fixed.png', fullPage: true })
  console.log('Screenshot saved: 11-mobile-fixed.png')

  // Test scrolling
  await page.evaluate(() => window.scrollTo(0, 500))
  await page.waitForTimeout(500)
  await page.screenshot({ path: 'qa-screenshots/12-mobile-scrolled.png', fullPage: true })
  console.log('Screenshot saved: 12-mobile-scrolled.png')

  await browser.close()
  console.log('\nMobile test complete!')
}

runMobileTest().catch(console.error)
