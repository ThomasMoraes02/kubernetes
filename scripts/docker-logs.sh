#!/bin/bash

CONTAINER_NAME="${CONTAINER_NAME:-k8s-app-container}"

echo "📋 Showing container logs..."
docker logs -f $CONTAINER_NAME
