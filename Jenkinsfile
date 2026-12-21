
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t my-website:latest .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f my-website-container || true

                    docker run -d \
                    --name my-website-container \
                    -p 8085:80 \
                    my-website:latest
                '''
            }
        }

        stage('Verify Website') {
            steps {
                sh 'curl -f http://localhost:8085'
            }
        }
    }

    post {
        success {
            echo 'Website deployed successfully!'
        }
        failure {
            echo 'Deployment failed!'
        }
    }
}
