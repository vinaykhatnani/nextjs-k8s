# 🚀 Next.js on Kubernetes — DevOps Internship Assessment

## Overview
This project demonstrates a **Next.js web application** deployed to **Kubernetes (Minikube)** using:
- Docker containerization
- GitHub Actions (CI/CD)
- GHCR (GitHub Container Registry)

## 🧩 Steps to Run Locally
```bash
npm install
npm run dev
# visit http://localhost:3000
```

## 🐳 Docker
```bash
docker build -t nextjs-k8s:local .
docker run -p 3000:3000 nextjs-k8s:local
```

## ☸️ Kubernetes (Minikube)
```bash
minikube start
eval $(minikube docker-env)
docker build -t nextjs-k8s:local .
kubectl apply -f k8s/
minikube service nextjs-service --url
```

## ⚙️ CI/CD (GitHub Actions)
The workflow `.github/workflows/ci.yml` automatically builds & pushes Docker images to GHCR.

## 📦 Folder Structure
```
nextjs-k8s/
├── .github/workflows/ci.yml
├── k8s/deployment.yaml
├── k8s/service.yaml
├── pages/index.js
├── Dockerfile
├── .dockerignore
├── package.json
├── README.md
```

## 🧑‍💻 Maintainer
**Your Name**  
DevOps Internship Assessment Submission
