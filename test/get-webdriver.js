const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const chromedriver = require('chromedriver');
// rm -rf ~/.browser-driver-manager && pnpm exec browser-driver-manager install chromedriver --verbose
// require('dotenv').config({ path: '~/.browser-driver-manager/.env' });
const chromedriverPath = process.env.CHROMEDRIVER_BIN || chromedriver.path;
// process.env.CHROMEDRIVER_TEST_PATH ||
// chromedriver.path ||
// process.env.CHROMEWEBDRIVER ||
// process.env.CHROME_BIN ||
// process.env.CHROME_TEST_PATH
console.log(
  `CHROME DRIVER (get) ===1 ${chromedriverPath} (${process.env.CHROMEDRIVER_BIN} --- ${chromedriver.path} --- ${process.env.CHROMEDRIVER_TEST_PATH} --- ${process.env.CHROME_BIN} --- ${process.env.CHROME_TEST_VERSION} --- ${process.env.CHROME_TEST_PATH} --- ${process.env.CHROMEWEBDRIVER}`
);

const getWebdriver = () => {
  const service = new chrome.ServiceBuilder(chromedriverPath);
  const options = new chrome.Options().addArguments(
    '--headless',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--no-proxy-server'
  );

  if (process.env.CHROME_BIN) {
    options.setBinaryPath(process.env.CHROME_BIN);
  }

  return new Builder()
    .setChromeOptions(options)
    .forBrowser('chrome')
    .setChromeService(service)
    .build();
};

module.exports.getWebdriver = getWebdriver;
