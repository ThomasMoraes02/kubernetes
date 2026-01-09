#!/bin/bash

# Configuration
IMAGE_NAME="${IMAGE_NAME:-k8s-app}"
IMAGE_TAG="${IMAGE_TAG:-latest}"
CONTAINER_NAME="${CONTAINER_NAME:-k8s-app-container}"
PORT="${PORT:-3000}"

echo "🚀 Running Docker container..."

# Stop and remove existing container
if [ "$(docker ps -aq -f name=$CONTAINER_NAME)" ]; then
    echo "🛑 Stopping existing container..."
    docker stop $CONTAINER_NAME
    docker rm $CONTAINER_NAME
fi

# Run new container
echo "🏃 Starting container: $CONTAINER_NAME"
docker run -d \
    --name $CONTAINER_NAME \
    -p $PORT:3000 \
    --env-file .env.example \
    $IMAGE_NAME:$IMAGE_TAG

if [ $? -eq 0 ]; then
    echo "✅ Container started successfully!"
    echo "🌐 Application running at http://localhost:$PORT"
    echo "📚 Swagger docs at http://localhost:$PORT/api-docs"
    echo ""
    echo "📋 Container logs:"
    docker logs -f $CONTAINER_NAME
else
    echo "❌ Failed to start container!"
    exit 1
fi
