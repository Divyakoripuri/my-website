
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
            post {
                success {
                    emailext(
                        to: 'koripuridivya01@gmail.com
',
                        subject: 'SUCCESS: Checkout',
                        body: 'GitHub source code downloaded successfully!'
                    )
                }
                failure {
                    emailext(
                        to: 'koripuridivya01@gmail.com
',
                        subject: 'FAILED: Checkout',
                        body: 'GitHub checkout failed!'
                    )
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t my-website:latest .'
            }
            post {
                success {
                    emailext(
                        to: 'koripuridivya01@gmail.com
',
                        subject: 'SUCCESS: Docker Image Build',
                        body: 'Docker image created successfully!'
                    )
                }
                failure {
                    emailext(
                        to: 'koripuridivya01@gmail.com
',
                        subject: 'FAILED: Docker Image Build',
                        body: 'Docker image build failed!'
                    )
                }
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f my-website-container || true

                    docker run -d \
                    --name my-website-container \
                    -p 80:80 \
                    my-website:latest
                '''
            }
            post {
                success {
                    emailext(
                        to: 'koripuridivya01@gmail.com
',
                        subject: 'SUCCESS: Docker Deployment',
                        body: 'Docker container deployed successfully on port 80!'
                    )
                }
                failure {
                    emailext(
                        to: 'koripuridivya01@gmail.com
',
                        subject: 'FAILED: Docker Deployment',
                        body: 'Docker container deployment failed!'
                    )
                }
            }
        }

        stage('Verify Website') {
            steps {
                sh 'curl -f http://localhost/'
            }
            post {
                success {
                    emailext(
                        to: 'koripuridivya01@gmail.com
',
                        subject: 'SUCCESS: Website Verification',
                        body: 'Website is running successfully!'
                    )
                }
                failure {
                    emailext(
                        to: 'koripuridivya01@gmail.com
',
                        subject: 'FAILED: Website Verification',
                        body: 'Website verification failed!'
                    )
                }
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

