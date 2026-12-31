import { test, expect } from '@playwright/test';

test('login to practice account', async ({ page }) => {
  // 1. Navigate to the URL
  await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
   
  // 2. Fill Email Address using CSS selector
  await page.locator('#email').fill('pawankalyan2026@gmail.com');
//await page.waitForTimeout(3000);
  // 3. Fill Password using CSS selector
  await page.locator('#password').fill('abc123');
await page.waitForTimeout(3000);
  // 4. Click "Login to Practice Account" using CSS selector
   await page.locator('input[type="checkbox"]').click();
  await page.locator('button[type="submit"]').click();
 //await page.pause();
   
  
});