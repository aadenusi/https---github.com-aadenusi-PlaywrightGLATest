const BasePage = require('../common/BasePage');
const loginPageSelectors = require('../selectors/loginPageSelectors');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.selectors = loginPageSelectors;
    }

    async fillUsername(username) {
        await this.fillElement(this.selectors.usernameField, username);
    }

    async fillPassword(password) {
        await this.fillElement(this.selectors.passwordField, password);
    }

    async clickLoginSubmit() {
        await this.clickElement(this.selectors.loginSubmitButton);
    }

    async login(username, password) {
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickLoginSubmit();
    }

    async verifyLoginPageTitle() {
        await this.waitForPageLoad();
        return this.page.locator('title');
    }

    async isErrorMessageVisible() {
        return await this.isElementVisible(this.selectors.errorMessage);
    }

    async isSuccessMessageVisible() {
        return await this.isElementVisible(this.selectors.successMessage);
    }

    get loginPageTitle() {
        return this.selectors.loginPageTitle;
    }
}

module.exports = LoginPage;