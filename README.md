# FlashDeck — Cloud Native Flashcard & Quiz App

A microservices-based flashcard and quiz application built with cloud-native technologies. Developed as a university project for the Cloud Native course at Université Paris Cité (Master MIAGE).

## Architecture

```
                        ┌─────────────────────────┐
                        │     Nginx Ingress        │
                        │       (Gateway)          │
                        └────┬──────┬──────┬───────┘
                             │      │      │
                    /        │ /decks│ /quiz│
                             │      │      │
               ┌─────────────┘      │      └──────────────┐
               ▼                    ▼                      ▼
     ┌──────────────────┐ ┌──────────────────┐  ┌──────────────────┐
     │ frontend-service │ │flashcard-service │  │  quiz-service    │
     │   (Nginx + HTML) │ │ (Node.js/Express)│  │(Node.js/Express) │
     │     Port 80      │ │    Port 3000     │  │   Port 3001      │
     └──────────────────┘ └───────┬──────────┘  └────────┬─────────┘
                                  │                      │
                                  │    HTTP via K8s DNS   │
                                  │◄─────────────────────┘
                                  ▼
                          ┌──────────────┐
                          │  PostgreSQL  │
                          │  Port 5432   │
                          │  (PV/PVC)    │
                          └──────────────┘

        All inter-service traffic encrypted with Istio mTLS
```

## Technologies

| Technology | Purpose |
|---|---|
| Node.js / Express | Backend microservices |
| PostgreSQL 16 | Persistent data storage |
| Nginx | Frontend server & reverse proxy |
| Docker | Containerization |
| Kubernetes | Container orchestration |
| Istio | Service mesh & mTLS encryption |
| Nginx Ingress | API gateway / traffic routing |

## Project Structure

```
flashcard-project/
├── flashcard-service/          # Flashcard CRUD microservice
│   ├── config.js               # Environment configuration
│   ├── index.js                # Entry point
│   ├── controllers/
│   │   └── deckController.js   # Request/response handling
│   ├── routes/
│   │   └── decks.js            # Route definitions
│   ├── store/
│   │   └── deckStore.js        # Data access layer (PostgreSQL)
│   ├── Dockerfile
│   └── package.json
│
├── quiz-service/               # Quiz generation microservice
│   ├── config.js
│   ├── index.js
│   ├── controllers/
│   │   └── quizController.js
│   ├── routes/
│   │   └── quiz.js
│   ├── services/
│   │   └── flashcardClient.js  # Inter-service HTTP client
│   ├── store/
│   │   └── quizStore.js
│   ├── Dockerfile
│   └── package.json
│
├── frontend-service/           # Web interface
│   ├── index.html              # Single-page application
│   ├── nginx.conf              # Nginx configuration
│   └── Dockerfile
│
└── k8s/                        # Kubernetes manifests
    ├── flashcard-deployment.yaml
    ├── flashcard-service.yaml
    ├── quiz-deployment.yaml
    ├── quiz-service.yaml
    ├── frontend-deployment.yaml
    ├── frontend-service.yaml
    ├── postgres-deployment.yaml
    ├── postgres-service.yaml
    ├── postgres-secret.yaml
    ├── postgres-configmap.yaml
    ├── postgres-storage.yaml
    ├── ingress.yaml
    ├── istio-gateway.yaml
    └── peer-authentication.yaml
```

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [Minikube](https://minikube.sigs.k8s.io/docs/start/) or any Kubernetes cluster
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [Istio](https://istio.io/latest/docs/setup/getting-started/) (for mTLS)

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/haimymy/flashcard-project.git
cd flashcard-project
```

### 2. Set up the cluster

```bash
minikube start
minikube addons enable ingress
```

### 3. Install Istio

```bash
curl -L https://istio.io/downloadIstio | sh -
export PATH=$PWD/istio-*/bin:$PATH
istioctl install --set profile=demo -y
kubectl label namespace default istio-injection=enabled
```

### 4. Deploy the application

```bash
kubectl apply -f k8s/
```

### 5. Verify deployment

```bash
kubectl get pods
```

All pods should show `2/2` in the READY column (application + Istio sidecar).

### 6. Access the application

**With Minikube (KVM2 driver):**

```bash
echo "$(minikube ip) flashcard.local" | sudo tee -a /etc/hosts
```

Then open `http://flashcard.local` in your browser.

**With Minikube (Docker driver):**

```bash
kubectl port-forward -n ingress-nginx service/ingress-nginx-controller 8888:80
```

Then access via `curl -H "Host: flashcard.local" http://localhost:8888/decks`.

## API Endpoints

### Flashcard Service

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/decks` | List all decks |
| `GET` | `/decks/:id` | Get a deck by ID |
| `POST` | `/decks` | Create a new deck |
| `PUT` | `/decks/:id` | Update a deck |
| `DELETE` | `/decks/:id` | Delete a deck |
| `GET` | `/health` | Health check |

**Create a deck:**

```bash
curl -X POST http://flashcard.local/decks \
  -H "Content-Type: application/json" \
  -d '{"name": "My Deck", "cards": [{"question": "Q1", "answer": "A1"}]}'
```

### Quiz Service

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/quiz/generate/:deckId` | Generate a quiz from a deck |
| `GET` | `/quiz` | List all generated quizzes |
| `GET` | `/quiz/:id` | Get a quiz by ID |
| `GET` | `/health` | Health check |

**Generate a quiz (inter-service communication):**

```bash
curl -X POST http://flashcard.local/quiz/generate/1
```

## Docker Images

All images are published on Docker Hub:

- [haimymy/flashcard-service](https://hub.docker.com/r/haimymy/flashcard-service)
- [haimymy/quiz-service](https://hub.docker.com/r/haimymy/quiz-service)
- [haimymy/frontend-service](https://hub.docker.com/r/haimymy/frontend-service)

### Build images locally

```bash
cd flashcard-service && docker build -t haimymy/flashcard-service:latest . && cd ..
cd quiz-service && docker build -t haimymy/quiz-service:latest . && cd ..
cd frontend-service && docker build -t haimymy/frontend-service:latest . && cd ..
```

## Security

- **Istio Service Mesh** — Envoy sidecar proxies injected into every pod
- **mTLS (Mutual TLS)** — All service-to-service traffic encrypted automatically
- **Kubernetes Secrets** — Database credentials stored securely, not in plain text
- **ClusterIP Services** — Database not exposed externally

