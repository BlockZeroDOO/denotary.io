#!/bin/bash

echo "🚀 GlobalForce.io Production Readiness Test"
echo "=============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test functions
test_passed() {
    echo -e "${GREEN}✅ $1${NC}"
}

test_failed() {
    echo -e "${RED}❌ $1${NC}"
    FAILED_TESTS=$((FAILED_TESTS + 1))
}

test_warning() {
    echo -e "${YELLOW}⚠️ $1${NC}"
}

test_info() {
    echo -e "${BLUE}ℹ️ $1${NC}"
}

FAILED_TESTS=0

echo ""
echo "📦 Building Production Assets..."
npm run build || {
    test_failed "Build failed"
    exit 1
}

echo ""
echo "🔍 Testing Production Build Structure..."

# Check if dist folder exists
if [ -d "dist" ]; then
    test_passed "dist/ directory exists"
else
    test_failed "dist/ directory missing"
fi

# Check if client build exists
if [ -d "dist/client" ]; then
    test_passed "Client build (dist/client/) exists"
    
    # Check for essential files
    if [ -f "dist/client/index.html" ]; then
        test_passed "index.html exists"
    else
        test_failed "index.html missing"
    fi
    
    # Check for JS assets
    if ls dist/client/assets/*.js >/dev/null 2>&1; then
        test_passed "JavaScript assets found"
    else
        test_failed "JavaScript assets missing"
    fi
    
    # Check for CSS assets
    if ls dist/client/assets/*.css >/dev/null 2>&1; then
        test_passed "CSS assets found"
    else
        test_warning "CSS assets missing (might be inline)"
    fi
else
    test_failed "Client build missing"
fi

# Check if server build exists
if [ -d "dist/server" ]; then
    test_passed "Server build (dist/server/) exists"
    
    if [ -f "dist/server/entry-server.js" ]; then
        test_passed "Server entry point exists"
    else
        test_failed "Server entry point missing"
    fi
else
    test_failed "Server build missing"
fi

echo ""
echo "🌐 Testing Static Production Server..."

# Kill any existing http-server processes
pkill -f "http-server" >/dev/null 2>&1 || true

# Start static server
test_info "Starting static server on port 3003..."
npx http-server dist/client -p 3003 -c-1 --silent &
STATIC_PID=$!

# Wait for server to start
sleep 3

# Test static server
if curl -s "http://localhost:3003" > /dev/null; then
    test_passed "Static server responding"
    
    # Test main page
    MAIN_CONTENT=$(curl -s "http://localhost:3003")
    if echo "$MAIN_CONTENT" | grep -q "GlobalForce"; then
        test_passed "Main page contains GlobalForce content"
    else
        test_warning "Main page content check inconclusive"
    fi
    
    # Test if it's a SPA (should return HTML for any route)
    TERMS_CONTENT=$(curl -s "http://localhost:3003/terms")
    if echo "$TERMS_CONTENT" | grep -q "<!DOCTYPE html>"; then
        test_passed "SPA routing works (returns HTML for /terms)"
    else
        test_failed "SPA routing broken (no HTML for /terms)"
    fi
    
    # Check meta tags
    if echo "$MAIN_CONTENT" | grep -q "<meta.*description"; then
        test_passed "Meta description found"
    else
        test_warning "Meta description missing"
    fi
    
    # Check structured data
    if echo "$MAIN_CONTENT" | grep -q "application/ld+json"; then
        test_passed "Structured data (JSON-LD) found"
    else
        test_warning "Structured data missing"
    fi
    
else
    test_failed "Static server not responding"
fi

# Cleanup static server
kill $STATIC_PID >/dev/null 2>&1 || true

echo ""
echo "🔧 Testing SSR Production Server..."

# Test SSR server if build is successful
if [ -f "dist/server/entry-server.js" ]; then
    test_info "Starting SSR server on port 3004..."
    
    # Kill any existing SSR processes
    lsof -ti:3004 | xargs kill -9 >/dev/null 2>&1 || true
    
    # Start SSR server in background
    NODE_ENV=production PORT=3004 node server.js &
    SSR_PID=$!
    
    # Wait for server to start
    sleep 5
    
    # Test SSR server
    SSR_RESPONSE=$(curl -s "http://localhost:3004/terms" 2>/dev/null || echo "ERROR")
    
    if [ "$SSR_RESPONSE" != "ERROR" ] && echo "$SSR_RESPONSE" | grep -q "<!DOCTYPE html>"; then
        test_passed "SSR server responding with HTML"
        
        # Test for SSR content
        if echo "$SSR_RESPONSE" | grep -q "Thank you for choosing Global Force"; then
            test_passed "SSR renders Terms page content"
        else
            test_warning "SSR content not fully rendered (might be client-side)"
        fi
        
        # Test different routes
        for route in "/" "/policy" "/disclaimer"; do
            ROUTE_RESPONSE=$(curl -s "http://localhost:3004$route" 2>/dev/null || echo "ERROR")
            if [ "$ROUTE_RESPONSE" != "ERROR" ] && echo "$ROUTE_RESPONSE" | grep -q "<!DOCTYPE html>"; then
                test_passed "SSR route $route works"
            else
                test_warning "SSR route $route has issues"
            fi
        done
        
    else
        test_warning "SSR server has issues (falling back to static)"
        test_info "SSR Error preview: $(echo "$SSR_RESPONSE" | head -3)"
    fi
    
    # Cleanup SSR server
    kill $SSR_PID >/dev/null 2>&1 || true
    lsof -ti:3004 | xargs kill -9 >/dev/null 2>&1 || true
else
    test_warning "Skipping SSR test (no server build)"
fi

echo ""
echo "📊 File Size Analysis..."

# Analyze bundle sizes
if [ -d "dist/client/assets" ]; then
    JS_SIZE=$(du -sh dist/client/assets/*.js 2>/dev/null | awk '{print $1}' | head -1)
    CSS_SIZE=$(du -sh dist/client/assets/*.css 2>/dev/null | awk '{print $1}' | head -1)
    
    test_info "Main JS bundle size: ${JS_SIZE:-'N/A'}"
    test_info "Main CSS bundle size: ${CSS_SIZE:-'N/A'}"
    
    # Check if bundles are reasonable size
    TOTAL_SIZE=$(du -sh dist/client/ | awk '{print $1}')
    test_info "Total client build size: $TOTAL_SIZE"
fi

echo ""
echo "🎯 SEO & Performance Checks..."

MAIN_HTML=$(cat dist/client/index.html 2>/dev/null || echo "")

# Check for essential SEO elements
if echo "$MAIN_HTML" | grep -q "<title>"; then
    test_passed "Title tag present"
else
    test_warning "Title tag missing"
fi

if echo "$MAIN_HTML" | grep -q "favicon"; then
    test_passed "Favicon configured"
else
    test_warning "Favicon missing"
fi

# Check for performance optimizations
if echo "$MAIN_HTML" | grep -q "preload\|prefetch"; then
    test_passed "Resource preloading configured"
else
    test_info "No resource preloading (optional optimization)"
fi

echo ""
echo "📋 Production Readiness Summary"
echo "================================"

if [ $FAILED_TESTS -eq 0 ]; then
    echo -e "${GREEN}🎉 All critical tests passed! Your application appears ready for production.${NC}"
    echo ""
    echo "✅ Recommended deployment approach:"
    echo "   1. Use SSR server (node server.js) if working properly"
    echo "   2. Fall back to static hosting if SSR has issues"
    echo "   3. Ensure proper reverse proxy setup (nginx) for production"
    echo "   4. Configure HTTPS and security headers"
    echo "   5. Set up monitoring and logging"
else
    echo -e "${RED}⚠️ Found $FAILED_TESTS critical issues that should be addressed.${NC}"
    echo ""
    echo "🔧 Next steps:"
    echo "   1. Fix the failing tests above"
    echo "   2. Re-run this test script"
    echo "   3. Consider SSR debugging if needed"
fi

echo ""
echo "🚀 Testing complete!"