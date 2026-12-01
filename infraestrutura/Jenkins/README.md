![alt text](image-1.png)
# Jenkins

## What is it?

Jenkins is an open-source automation server mainly used for continuous integration (CI) and continuous delivery (CD) in software development. It automates tasks such as building, testing, and deploying code, enabling faster and more efficient software integration and delivery.

## Installation and configuration

Make sure Helm is installed.

First, add the official Jenkins chart repository:

```bash
helm repo add jenkins https://charts.jenkins.io
helm repo update
```

Then create a namespace to logically separate and isolate the resources:

```bash
kubectl create namespace jenkins
```

Create a `values.yaml` file to provide the Jenkins configuration:

```yaml
controller:
  admin:
    username: admin
    password: admin123

  serviceType: NodePort
  servicePort: 8080
  nodePort: 30080

  resources:
    requests:
      cpu: "500m"
      memory: "512Mi"
    limits:
      cpu: "1"
      memory: "1Gi"
```

Install Jenkins using the values file:

```bash
helm install jenkins jenkins/jenkins -n jenkins -f values.yaml
```
