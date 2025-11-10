#!/bin/bash

# iOS Setup Script
# This script installs all dependencies needed for iOS development

set -e  # Exit on error

echo "🔧 Setting up iOS development environment..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the project root.${NC}"
    exit 1
fi

# Check prerequisites
echo -e "\n${BLUE}🔍 Checking prerequisites...${NC}"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ first.${NC}"
    exit 1
else
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Node.js ${NODE_VERSION} found${NC}"
fi

# Check Yarn
if ! command -v yarn &> /dev/null; then
    echo -e "${RED}❌ Yarn is not installed. Please install Yarn first.${NC}"
    exit 1
else
    YARN_VERSION=$(yarn -v)
    echo -e "${GREEN}✓ Yarn ${YARN_VERSION} found${NC}"
fi

# Check CocoaPods
if ! command -v pod &> /dev/null; then
    echo -e "${YELLOW}⚠️  CocoaPods is not installed.${NC}"
    echo -e "${BLUE}Installing CocoaPods...${NC}"
    sudo gem install cocoapods
else
    POD_VERSION=$(pod --version)
    echo -e "${GREEN}✓ CocoaPods ${POD_VERSION} found${NC}"
fi

# Check Xcode
if ! command -v xcodebuild &> /dev/null; then
    echo -e "${RED}❌ Xcode is not installed. Please install Xcode from the Mac App Store.${NC}"
    exit 1
else
    XCODE_VERSION=$(xcodebuild -version | head -n 1)
    echo -e "${GREEN}✓ ${XCODE_VERSION} found${NC}"
fi

# Install Node dependencies
echo -e "\n${BLUE}📦 Installing Node dependencies...${NC}"
yarn install

# Install CocoaPods dependencies
echo -e "\n${BLUE}📱 Installing CocoaPods dependencies...${NC}"
cd ios
pod install
cd ..

echo -e "\n${GREEN}✅ iOS setup completed successfully!${NC}"
echo -e "\n${BLUE}Next steps:${NC}"
echo -e "  1. Run ${GREEN}./run-ios.sh${NC} to build and launch the app"
echo -e "  2. Or run ${GREEN}yarn ios${NC} directly"
echo -e "  3. Or open ${GREEN}ios/kirusachannel.xcworkspace${NC} in Xcode"

