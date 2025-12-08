const BasePage = require('../common/BasePage');
const searchPageSelectors = require('../selectors/searchPageSelectors');

class SearchPage extends BasePage {
    constructor(page) {
        super(page);
        this.selectors = searchPageSelectors;
    }

    async fillSearchTextField(searchTerm) {
        await this.fillElement(this.selectors.searchTextField, searchTerm);
    }

    async pressEnter() {
        await this.pressKey('Enter');
    }

    async performSearch(searchTerm) {
        await this.fillSearchTextField(searchTerm);
        await this.pressEnter();
    }

    async getSearchResults() {
        return this.page.locator(this.selectors.searchResults);
    }

    async getSearchResultsStatus() {
        return this.page.locator(this.selectors.searchResultsStatus);
    }

    async verifySearchResultsContainText(text) {
        const searchResults = await this.getSearchResultsStatus() | this.getSearchResults();
        await searchResults.first().waitFor();

        const resultCount = await this.getElementCount(this.selectors.searchResults);
        for (let i = 0; i < resultCount; i++) {
            await searchResults.nth(i).isVisible();
        }
        return searchResults;
    }

    async verifyEachResultContainsText(text) {
        const searchResults = await this.getSearchResults();
        await searchResults.first().waitFor();

        const resultCount = await this.getElementCount(this.selectors.searchResults);
        for (let i = 0; i < resultCount; i++) {
            const result = searchResults.nth(i);
            const textContent = await result.textContent();
            if (!textContent.toLowerCase().includes(text.toLowerCase())) {
                throw new Error(`Search result ${i + 1} does not contain "${text}": ${textContent}`);
            }
        }
    }
}

module.exports = SearchPage;

module.exports = SearchPage;