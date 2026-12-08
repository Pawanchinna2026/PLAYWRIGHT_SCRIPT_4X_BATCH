import { test } from '@playwright/test';

test('Open Flipkart website', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
});