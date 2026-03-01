#!/bin/bash
set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo "=========================================="
echo "  Pokédex Deployment Script"
echo "=========================================="
echo ""

print_status()  { echo -e "${GREEN}✓${NC} $1"; }
print_warning() { echo -e "${YELLOW}⚠${NC} $1"; }
print_error()   { echo -e "${RED}✗${NC} $1"; }

# ===========================
# Parse Arguments
# ===========================
SKIP_BUILD=false

while [[ $# -gt 0 ]]; do
    case $1 in
        --skip-build)
            SKIP_BUILD=true
            shift
            ;;
        *)
            print_error "Unknown option: $1"
            echo "Usage: $0 [--skip-build]"
            exit 1
            ;;
    esac
done

echo "  Skip Build : $SKIP_BUILD"
echo ""

# ===========================
# Step 1: Docker Image Build
# ===========================
if [ "$SKIP_BUILD" = false ]; then
    echo "=========================================="
    echo "  Step 1: Building Docker Images"
    echo "=========================================="

    if ! command -v docker &> /dev/null; then
        print_error "Docker not found. Please install Docker."
        exit 1
    fi

    print_status "Building Backend image (Laravel)..."
    docker build -t dafahan/pokedex-backend:latest ./backend --no-cache

    print_status "Building Frontend image (Next.js)..."
    docker build \
        --build-arg NEXT_PUBLIC_API_URL=https://api-pokedex.dafahan.dev/api/v1 \
        -t dafahan/pokedex-frontend:latest \
        ./frontend --no-cache

    print_status "Docker images built successfully"
    echo ""
else
    print_warning "Skipping Docker build"
    echo ""
fi

# ===========================
# Step 2: Import Images to K3s
# ===========================
echo "=========================================="
echo "  Step 2: Importing Images to K3s"
echo "=========================================="

if ! command -v k3s &> /dev/null; then
    print_warning "k3s not found — skipping image import (assuming images are already available)"
else
    print_status "Removing old images from k3s containerd..."
    sudo k3s ctr images rm docker.io/dafahan/pokedex-backend:latest 2>/dev/null || true
    sudo k3s ctr images rm docker.io/dafahan/pokedex-frontend:latest 2>/dev/null || true

    print_status "Importing Backend image..."
    docker save dafahan/pokedex-backend:latest | sudo k3s ctr images import -

    print_status "Importing Frontend image..."
    docker save dafahan/pokedex-frontend:latest | sudo k3s ctr images import -

    print_status "Images imported. Verifying:"
    sudo k3s ctr images ls | grep pokedex
fi
echo ""

# ===========================
# Step 3: Apply Kubernetes Manifests
# ===========================
echo "=========================================="
echo "  Step 3: Deploying to Kubernetes"
echo "=========================================="

if ! command -v kubectl &> /dev/null; then
    print_error "kubectl not found"
    exit 1
fi

print_status "Applying manifests..."
kubectl apply -f k8s/00-namespace.yaml
kubectl apply -f k8s/01-secrets.yaml
kubectl apply -f k8s/02-storage.yaml
kubectl apply -f k8s/03-redis.yaml
kubectl apply -f k8s/04-pokedex-app.yaml
kubectl apply -f k8s/05-ingress.yaml

echo ""
print_warning "Restarting pods to use new images..."
kubectl delete pods -n pokedex -l app=pokedex,component=backend  2>/dev/null || true
kubectl delete pods -n pokedex -l app=pokedex,component=frontend 2>/dev/null || true

echo ""
print_status "Waiting for pods to be ready..."
kubectl wait --for=condition=ready pod -n pokedex -l app=pokedex,component=backend  --timeout=180s || true
kubectl wait --for=condition=ready pod -n pokedex -l app=pokedex,component=frontend --timeout=180s || true
echo ""

# ===========================
# Step 4: Verify
# ===========================
echo "=========================================="
echo "  Step 4: Verifying Deployment"
echo "=========================================="

echo ""
echo "Pod Status:"
kubectl get pods -n pokedex

echo ""
echo "Service Status:"
kubectl get svc -n pokedex

echo ""
echo "Ingress Status:"
kubectl get ingress -n pokedex

echo ""
echo "=========================================="
echo "  Deployment Complete!"
echo "=========================================="
echo ""
echo "  Frontend : https://pokedex.dafahan.dev"
echo "  Backend  : https://api-pokedex.dafahan.dev"
echo ""
echo "Useful commands:"
echo "  Watch pods       : kubectl get pods -n pokedex -w"
echo "  Backend logs     : kubectl logs -n pokedex -l component=backend -f"
echo "  Frontend logs    : kubectl logs -n pokedex -l component=frontend -f"
echo "  Redis logs       : kubectl logs -n pokedex -l component=redis -f"
echo ""
echo "Test API:"
echo "  curl https://api-pokedex.dafahan.dev/api/v1/pokemon?limit=5"
echo ""
