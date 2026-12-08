import { test } from '@playwright/test';

test('Open multiple ecommerce websites', async ({ browser }) => {
  const context = await browser.newContext();

  const flipkartPage = await context.newPage();
  const amazonPage = await context.newPage();
  const myntraPage = await context.newPage();

  await Promise.all([
    flipkartPage.goto('https://www.flipkart.com'),
    amazonPage.goto('https://www.amazon.in'),
    myntraPage.goto('https://www.myntra.com')
  ]);

  await flipkartPage.waitForTimeout(500);
});