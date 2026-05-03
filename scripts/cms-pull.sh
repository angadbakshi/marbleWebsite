#!/usr/bin/env bash
# cms-pull.sh — Pull latest CommonCMS files into this project
# Usage: ./scripts/cms-pull.sh

set -e

CMS_DIR="$(cd "$(dirname "$0")/../../../CommonCMS" && pwd)"
PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

if [ ! -d "$CMS_DIR" ]; then
  echo "❌  CommonCMS not found at $CMS_DIR"
  echo "    Clone it first: git clone https://github.com/angadbakshi/CommonCMS.git $CMS_DIR"
  exit 1
fi

echo "📥  Pulling from CommonCMS → $PROJECT_DIR"

# Server
cp "$CMS_DIR/server/index.js"           "$PROJECT_DIR/server/index.js"
echo "  ✓ server/index.js"

# Client context + components + page
cp "$CMS_DIR/client/src/context/SiteSettings.tsx"          "$PROJECT_DIR/src/context/SiteSettings.tsx"
cp "$CMS_DIR/client/src/components/ThemeProvider.tsx"       "$PROJECT_DIR/src/components/ThemeProvider.tsx"
cp "$CMS_DIR/client/src/components/SEOHead.tsx"             "$PROJECT_DIR/src/components/SEOHead.tsx"
cp "$CMS_DIR/client/src/components/GoogleAnalytics.tsx"     "$PROJECT_DIR/src/components/GoogleAnalytics.tsx"
cp "$CMS_DIR/client/src/components/StructuredData.tsx"      "$PROJECT_DIR/src/components/StructuredData.tsx"
cp "$CMS_DIR/client/src/pages/AdminPage.tsx"                "$PROJECT_DIR/src/pages/AdminPage.tsx"
echo "  ✓ client files"

echo "✅  Done. Review changes with: git diff"
