pipeline {
    agent any

    environment {
        IMAGE_NAME = "royabhishek2645/simpleexpress"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME:latest .'
            }
        }

        stage('Push Docker Image') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    sh '''
                    echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin
                    docker push $IMAGE_NAME:latest
                    '''
                }
            }
        }

        stage('Deploy To Kubernetes') {
            steps {
                sshagent(['k8s-ssh']) {
                    sh '''
                    ssh -o StrictHostKeyChecking=no ubuntu@13.207.137.217 "
                    kubectl rollout restart deployment express-app
                    "
                    '''
                }
            }
        }
    }
}