import { test, expect, Locator } from '@playwright/test';

test('Verify the error message in the wingify', async ({ page }) => {
    await page.goto('https://app.wingify.com/#/login');
    let usernameField: Locator = page.locator("#login-username");
    await usernameField.fill("abc@gmail.com") // css selector
    let passwordField: Locator = page.locator("#login-password");
    await passwordField.fill("123") // css selector
    let signInButton: Locator = page.locator("#js-login-btn"); // css selector
    await signInButton.click();
     await page.waitForTimeout(2000); // Wait for 2 seconds to allow the error message to appear
    let errorMessage =  page.locator("#js-notification-box-msg") // css selector
   let errorMessages_text = await errorMessage.innerText();
   console.log( errorMessages_text)
     // Wait for 2 seconds to allow the error message to appear
   // Assertion to check the error message text
    //await expect(errorMessage).toContainText("Your email, password, IP address or location did not match");
   
   // await page.pause();
  
});

