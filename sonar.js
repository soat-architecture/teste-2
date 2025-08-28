const { default: scanner } = require('sonarqube-scanner');

scanner({
    serverUrl: 'http://localhost:9000',
    token: 'sqa_071d4b14568bfe4c42ee020518906e8fabfc2cf3',
    options: {
        'sonar.projectKey': 'teste',
        'sonar.sources': './src',
        'sonar.tests': './tests',
        'sonar.inclusions': '**/*.ts',
        'sonar.test.inclusions': '**/*.spec.ts',
        'sonar.testExecutionReportPaths': 'test-report.xml',
        'sonar.typescript.lcov.reportPaths': 'coverage/lcov.info',
        'sonar.coverage.exclusions': '**/*.spec.ts',
        'sonar.test.exclusions': '**/*.spec.ts',
        'sonar.test.reportPaths': 'test-report.xml',
        'sonar.test.failure.ignore': true,
        'sonar.test.success.ignore': true,
    }
}, () => process.exit()).then(r => {});
