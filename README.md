# Smart Parking UI - AI Assistant Chatbot

A modern Next.js application that provides an AI-powered chatbot interface for smart parking inquiries. Users can ask questions about parking availability, pricing, locations, and more.

## Overview

**Smart Parking UI** is a React-based frontend application built with [Next.js](https://nextjs.org) that connects to a backend AI service to provide intelligent responses about parking-related queries. The application features:

- 💬 Real-time chat interface
- 🎨 Clean, responsive UI built with Tailwind CSS
- 🔄 Message history management
- ⚠️ Error handling with user-friendly messages
- 🐳 Docker containerization
- ☸️ Kubernetes deployment ready

## Tech Stack

- **Framework**: Next.js 16.2.6
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Runtime**: Node.js 20 (Alpine)
- **Package Manager**: npm
- **Linting**: ESLint

## Project Structure

```
smart-parking-ui/
├── app/                          # Next.js app directory
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   └── services/
│       └── api/
│           └── chat.ts           # API client for AI chat
├── components/
│   └── chat/
│       └── ChatContainer.tsx     # Main chat UI component
├── types/
│   └── chat.ts                   # TypeScript type definitions
├── public/                       # Static assets
├── k8s/                         # Kubernetes deployment files
│   ├── frontend-deployment.yaml # Frontend deployment config
│   └── frontend-service.yaml    # Frontend service config
├── Dockerfile                    # Docker build configuration
├── .env.local                    # Environment variables (local)
└── package.json                  # Project dependencies
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn
- Docker (for containerization)
- Kubernetes cluster (for deployment)

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API URL:**
   
   Create or update `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8080
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Building & Deployment

### Docker

Build the Docker image:

```bash
docker build -t smart-parking-ui:v1 .
```

### Kubernetes

Deploy to your Kubernetes cluster:

```bash
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml
```

#### Environment Variables in Kubernetes

The frontend requires the `NEXT_PUBLIC_API_URL` environment variable. Update `k8s/frontend-deployment.yaml`:

```yaml
env:
  - name: NEXT_PUBLIC_API_URL
    value: "http://<api-service-ip>:<api-port>"
```

**Important:** For local Minikube development, use the NodePort of the API service:
```yaml
value: "http://127.0.0.1:30007"  # Adjust port as needed
```

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Run ESLint
```

## Architecture

### Chat Flow

1. User types a message in the input field
2. Message is added to the chat history (optimistic update)
3. `askQuestion()` sends the message to `/api/ai/chat` endpoint
4. AI service processes and returns an answer
5. Response is added to chat history

### API Integration

The application communicates with a backend AI service via REST API:

- **Endpoint**: `{NEXT_PUBLIC_API_URL}/api/ai/chat`
- **Method**: POST
- **Request**: `{ "question": "user message" }`
- **Response**: `{ "answer": "AI response" }`

## Component Details

### ChatContainer.tsx

Main component handling:
- Message state management with `useState`
- User input handling
- API requests to the AI service
- Loading state during API calls
- Error handling with fallback messages
- Message rendering with role-based styling

### Message Types

```typescript
type Message = {
  role: "user" | "assistant";
  content: string;
};
```

## Environment Configuration

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend AI service URL | `http://localhost:8080` |
| `NODE_ENV` | Environment (dev/production) | `development` |

**Note:** `NEXT_PUBLIC_` prefix makes this variable available in the browser. It's embedded during the build process.

## Troubleshooting

### API Connection Errors

**Error**: `net::ERR_CONNECTION_REFUSED`

**Causes & Solutions**:
1. **Backend not running**: Ensure the AI service is running and accessible
2. **Wrong URL**: Verify `NEXT_PUBLIC_API_URL` matches your backend service
3. **Network isolation**: In Kubernetes, ensure frontend can reach the API service (use NodePort for external access)
4. **Browser cache**: Clear browser cache or try incognito mode

### Build Issues

If you see hardcoded `localhost:8080` in API calls after deployment:
- Rebuild the Docker image: `docker build --no-cache -t smart-parking-ui:v1 .`
- Redeploy: `kubectl rollout restart deployment/smart-parking-ui`

The `NEXT_PUBLIC_*` variables are compiled at build time, not runtime.

## Next Steps

- Add authentication (JWT tokens)
- Implement message persistence
- Add typing indicators
- Support file uploads for parking documents
- Implement message search/filtering
- Add dark mode theme

## Quick Start Guide

### For Local Development

1. **Clone the repository** (if not already done)
   ```bash
   cd smart-parking-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   # Create .env.local with backend API URL
   echo "NEXT_PUBLIC_API_URL=http://localhost:8080" > .env.local
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

### For Kubernetes Deployment

1. **Build Docker image**
   ```bash
   docker build -t smart-parking-ui:v1 .
   ```

2. **Deploy to Kubernetes**
   ```bash
   kubectl apply -f k8s/frontend-deployment.yaml
   kubectl apply -f k8s/frontend-service.yaml
   ```

3. **Wait for pod to be ready**
   ```bash
   kubectl get pods -w
   # Wait for smart-parking-ui pod to show "1/1 Running"
   ```

4. **Access the application**
   ```bash
   # Get the service URL
   minikube service smart-parking-ui
   # Or use kubectl port-forward
   kubectl port-forward svc/smart-parking-ui 3000:3000
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## License

This project is part of the Smart Parking system.
