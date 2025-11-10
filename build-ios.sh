#!/bin/bash

# iOS Build Script (Build Only - No Simulator)
# This script builds the iOS app without running it

set -e  # Exit on error

echo "🚀 Starting iOS build (build only)..."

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

# Step 1: Install Node dependencies (if needed)
if [ ! -d "node_modules" ]; then
    echo -e "\n${BLUE}📦 Installing Node dependencies...${NC}"
    yarn install
fi

# Step 2: Install CocoaPods dependencies (if needed)
if [ ! -d "ios/Pods" ]; then
    echo -e "\n${BLUE}📱 Installing CocoaPods dependencies...${NC}"
    cd ios
    pod install
    cd ..
fi

# Step 3: Build iOS app
echo -e "\n${BLUE}🏗️  Building iOS app...${NC}"
cd ios
xcodebuild -workspace kirusachannel.xcworkspace \
    -scheme kirusachannel \
    -configuration Debug \
    -destination 'platform=iOS Simulator,name=iPhone 17 Pro' \
    -derivedDataPath ./build \
    clean build

cd ..
echo -e "\n${GREEN}✅ iOS build completed successfully!${NC}"

