import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SecurePage from '../pageobjects/secure.page.js'

const users = [
    {username: 'standard_user', shouldwork: true },
    {username: 'locked_out_user', shouldwork: false},
    {username: 'problem_user', shouldwork: true },
    {username: 'performance_glitch_user', shouldwork: true },
    {username: 'error_user', shouldwork: true },
    {username: 'visual_user' , shouldwork: true },
];

describe ('Positive login tests results', () => {
    for (const user of users) {
        let testResults = user.shouldwork 
        if (user.shouldwork) {
            testResults = `should login with user: ${user.username}`; //all of them except locked_out_user
        } else {
            testResults = `should not login with user: ${user.username}`; } //specifically for locked_out_user

        it(testResults, async () => {
            await LoginPage.open()
            await LoginPage.login(user.username, 'secret_sauce');

            if (user.shouldwork) {
                await expect(SecurePage.appLogo).toBeDisplayed()
            } else {
                await expect(SecurePage.lockedError).toBeDisplayed();
            }
        });
    }
    }); 

describe('Negative login test with invalid credentials', () => {
    for (const user of users) {
    it(`should not login with invalid credentials for ${user.username}`, async () => {
        await LoginPage.open();
        await LoginPage.login(user.username, 'secret_sausage'); //invalid password
        await expect(SecurePage.invalidError).toHaveText(expect.stringContaining('Epic sadface: Username and password'));
    });
}
});