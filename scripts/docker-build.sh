#!/bin/bash

# Configuration
IMAGE_NAME="${IMAGE_NAME:-k8s-app}"
IMAGE_TAG="${IMAGE_TAG:-latest}"
REGISTRY="${REGISTRY:-}"

if [ ! -z "$REGISTRY" ]; then
    FULL_IMAGE_NAME="$REGISTRY/$IMAGE_NAME:$IMAGE_TAG"
else
    FULL_IMAGE_NAME="$IMAGE_NAME:$IMAGE_TAG"
fi

echo "🐳 Building Docker image: $FULL_IMAGE_NAME"

# Build the image
docker build -t $FULL_IMAGE_NAME .

if [ $? -eq 0 ]; then
    echo "✅ Docker image built successfully!"
    echo "📦 Image: $FULL_IMAGE_NAME"
    
    # Show image size
    docker images $FULL_IMAGE_NAME --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}"
    
    # Ask if user wants to push
    if [ ! -z "$REGISTRY" ]; then
        read -p "Do you want to push to registry? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            echo "📤 Pushing image to registry..."
            docker push $FULL_IMAGE_NAME
        fi
    fi
else
    echo "❌ Docker build failed!"
    exit 1
fi
