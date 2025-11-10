#!/bin/bash

# iOS Build Script for Kirusa Channel Mobile
# This script automates the iOS build process

set -e  # Exit on error

echo "🚀 Starting iOS build process..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the project root.${NC}"
    exit 1
fi

# Step 1: Install Node dependencies
echo -e "\n${BLUE}📦 Installing Node dependencies...${NC}"
yarn install

# Step 2: Install CocoaPods dependencies
echo -e "\n${BLUE}📱 Installing CocoaPods dependencies...${NC}"
cd ios
pod install
cd ..

# Step 3: Start Metro bundler in background (if not already running)
if ! lsof -i :8081 > /dev/null 2>&1; then
    echo -e "\n${BLUE}🔄 Starting Metro bundler...${NC}"
    yarn start > metro.log 2>&1 &
    METRO_PID=$!
    echo "Metro bundler started with PID: $METRO_PID"
    sleep 5  # Give Metro some time to start
fi

# Step 4: Build and run iOS app
echo -e "\n${BLUE}🏗️  Building and running iOS app...${NC}"
yarn ios

echo -e "\n${GREEN}✅ iOS build completed successfully!${NC}"

