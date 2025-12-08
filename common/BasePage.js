class BasePage {
    constructor(page) {
        this.page = page;
        this.baseUrl = 'https://www.london.gov.uk';
    }

    async navigate(path = '/talk-london/') {
        await this.page.goto(this.baseUrl + path);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    async clickElement(selector) {
        await this.page.locator(selector).click();
    }

    async fillElement(selector, text) {
        await this.page.locator(selector).fill(text);
    }

    async getElementText(selector) {
        return await this.page.locator(selector).textContent();
    }

    async isElementVisible(selector) {
        return await this.page.locator(selector).isVisible();
    }

    async getElementCount(selector) {
        return await this.page.locator(selector).count();
    }

    async pressKey(key) {
        await this.page.keyboard.press(key);
    }
}

module.exports = BasePage;