pipeline {
  agent any

  environment {
    CI = 'true'
    NPM_BIN = '/usr/bin/npm'
    NPX_BIN = '/usr/bin/npx'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh "${NPM_BIN} ci"
        sh "${NPX_BIN} playwright install --with-deps"
      }
    }

    stage('Test (Headless)') {
      steps {
        catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
          sh "${NPX_BIN} playwright test --max-failures=0"
        }
      }
    }

    stage('Generate Allure Report') {
      steps {
        catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
          sh "${NPX_BIN} allure generate allure-results --clean -o allure-report"
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**, allure-report/**', allowEmptyArchive: true
      emailext(
        subject: "Cashflow Automation Test Report - ${env.BUILD_TAG}",
        to: 'alaa.ali@foodics.com',
        mimeType: 'text/html',
        body: """<p>Playwright test run completed.</p>
                 <p>Build: ${env.BUILD_URL}</p>
                 <p>Report attached.</p>""",
        attachmentsPattern: 'playwright-report/**, allure-report/**'
      )
    }
  }
}
