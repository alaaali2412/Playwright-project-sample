const reporter = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap',
  jsonFile: 'reports/cucumber_report.json',   // input
  output: 'reports/cucumber_report.html',     // output
  reportSuiteAsScenarios: true,
  launchReport: true,
  metadata: {
    "Browser": "Chromium",
    "Platform": process.platform,
    "Executed": "Local"
  }
};

reporter.generate(options);
