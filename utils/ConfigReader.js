const fs = require('fs');
const yaml = require('js-yaml');
const path = require('path');

class ConfigReader {
    constructor() {
        const configPath = path.join(__dirname, '..', 'config', 'test-config.yml');
        this.config = yaml.load(fs.readFileSync(configPath, 'utf8'));
    }

    getTestCredentials() {
        return this.config.test_credentials;
    }

    getTestData() {
        return this.config.test_data;
    }

    getUrls() {
        return this.config.urls;
    }
}

module.exports = ConfigReader;