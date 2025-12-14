import { test, expect } from '@playwright/test';
const HomePage = require('../pages/HomePage');
const SearchPage = require('../pages/SearchPage');
const LoginPage = require('../pages/LoginPage');
const ConfigReader = require('../utils/ConfigReader');

let homePage, searchPage, loginPage, config, testData, credentials;

test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    searchPage = new SearchPage(page);
    loginPage = new LoginPage(page);
    config = new ConfigReader();
    testData = config.getTestData();
    credentials = config.getTestCredentials();

    // Common setup for all tests
    await homePage.navigate();
    await homePage.acceptCookies();
    await expect(page).toHaveTitle(homePage.homePageTitle);
});

test('User is able to search with relevant keyword', async ({ page }) => {
    // Perform search
    await homePage.clickSearchButton();
    await searchPage.performSearch(testData.search_term);
    
    // Wait for search results to load
    await searchPage.waitForSearchResults();

    // Verify search results
    const searchResults = await searchPage.getSearchResults();
    await expect(searchResults.first()).toBeVisible();

    // Check that each search result contains 'budget'
    const resultCount = await searchResults.count();
    for (let i = 0; i < resultCount; i++) {
        await expect(searchResults.nth(i)).toContainText(/budget/i);
    }
});

test('User is able to filter by open results', async ({ page }) => {
    // Perform search
    await homePage.clickSearchButton();
    await searchPage.performSearch("london");
    
    // Wait for search results to load
    await searchPage.waitForSearchResults();

    // Verify search results are visible
    const searchResults = await searchPage.getSearchResults();
    await expect(searchResults.first()).toBeVisible();

    // Apply filter
    await homePage.clickFilterButton();

    await homePage.applyFilterButton();

    // Get filtered results with status
    const searchResultsFiltered = await searchPage.getSearchResults();
    await expect(searchResultsFiltered.first()).toBeVisible();

    // Check that all results returned are open
    const resultCount = await searchResultsFiltered.count();

    for (let i = 0; i < resultCount; i++) {
        await expect(searchResultsFiltered.nth(i)).toContainText(/open/i);
    }
});

// test('User is able to login', async ({ page }) => {
//     // Click login button
//     await homePage.clickLoginButton();

//     // Verify we're on the login page
//     await expect(page).toHaveTitle(loginPage.loginPageTitle);

//     // Perform login with credentials from config
//     await loginPage.login(credentials.username, credentials.password);

//     // Wait for page to load after login attempt
//     await loginPage.waitForPageLoad();
//     // Verify successful login by checking for success message
//     const isSuccessVisible = await loginPage.isSuccessMessageVisible();
//     expect(isSuccessVisible).toBeTruthy();
// });