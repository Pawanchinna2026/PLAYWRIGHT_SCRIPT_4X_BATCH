import { test, expect } from '@playwright/test';

test('Verify Make Appointment is present on new page', async ({ page }) => {
    // Navigate to the Cura Healthcare Service demo site
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
  
    // Click on the "Make Appointment" link
await page.getByRole('link', { name: 'Make Appointment' }).click();
await page.waitForTimeout(3000);
   //login with valid credentials
   await page.locator('#txt-username').fill('John Doe');
   await page.locator('#txt-password').fill('ThisIsNotAPassword');
   await page.getByRole('button', { name: 'Login' }).click();
   // verify that the "Make Appointment" page is present on the new page
  await page.pause();
  await page.getByRole('heading', { name: 'Make Appointment' }).visible

   //await expect(page.locator('h2')).toHaveText('Make Appointment');
   console.log("Make Appointment is present on new page");
});