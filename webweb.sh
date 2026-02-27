#!/bin/bash

echo "🌑 Starting Modern Dark RDP Portal..."

# Check for Docker
if ! [ -x "$(command -v docker)" ]; then
  echo '❌ Error: Docker is not installed. Please install it first.'
  exit 1
fi

# Start the services
docker compose up -d

echo "------------------------------------------------"
echo "🚀 PORTAL READY: http://localhost:1010"
echo "🛠️  DRAG the window, TYPE the IP, and CONNECT!"
echo "------------------------------------------------"
echo "To shut down, run: docker compose down"