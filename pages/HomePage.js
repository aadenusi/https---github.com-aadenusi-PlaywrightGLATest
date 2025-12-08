const BasePage = require('../common/BasePage');
const homePageSelectors = require('../selectors/homePageSelectors');

class HomePage extends BasePage {
    constructor(page) {
        super(page);
        this.selectors = homePageSelectors;
    }

    async navigate() {
        await super.navigate('/talk-london/');
    }

    async acceptCookies() {
        await this.clickElement(this.selectors.cookieAcceptButton);
    }

    async verifyTitle() {
        await this.waitForPageLoad();
        return this.page.locator('title');
    }

    async clickSearchButton() {
        await this.clickElement(this.selectors.searchButton);
    }

    async clickLoginButton() {
        await this.clickElement(this.selectors.loginButton);
    }
    get homePageTitle() {
        return this.selectors.homePageTitle;
    }


    async clickFilterButton() {
        await this.clickElement(this.selectors.filterButton);
        await this.clickElement(this.selectors.SelectFilter);
    }

    async applyFilterButton() {
        await this.clickElement(this.selectors.applyfilterButton);
    }
}

module.exports = HomePage;