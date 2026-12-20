#!/bin/bash
set -e

APP_NAME="william-app"
SOURCE_DIR="$(pwd)/build"
TARGET_DIR="/var/www/$APP_NAME"

echo "__ Starting deployment for $APP_NAME..."
echo "Building production files..."
npm run build

echo "__ Copying files to $TARGET_DIR..."
sudo mkdir -p "$TARGET_DIR"
sudo rsync -av --delete "$SOURCE_DIR/" "$TARGET_DIR/"

sudo systemctl restart nginx

echo "__ Deployment complete!"
echo "Files have been updated in $TARGET_DIR"
