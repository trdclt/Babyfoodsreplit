#!/bin/bash
# Deploy fix script to handle the build output structure
# This script copies frontend files from dist/public to dist root for deployment

echo "Running build..."
npm run build

echo "Fixing deployment structure..."
# Copy all files from dist/public to dist root
cp -r dist/public/* dist/

# Remove the now-empty public directory
rm -rf dist/public

echo "Deployment structure fixed. Files are now in dist/ instead of dist/public/"
echo "Contents of dist/:"
ls -la dist/