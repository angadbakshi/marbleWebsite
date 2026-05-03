#!/usr/bin/env bash
# cms-push.sh — Push CMS changes from this project back to CommonCMS
# Usage: ./scripts/cms-push.sh "your commit message"

set -e

CMS_DIR="$(cd "$(dirname "$0")/../../../CommonCMS" && pwd)"
PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
MSG="${1:-"chore: sync from marbleWebsite"}"

if [ ! -d "$CMS_DIR" ]; then
  echo "❌  CommonCMS not found at $CMS_DIR"
  exit 1
fi

echo "📤  Pushing from $PROJECT_DIR → CommonCMS"

# Server
cp "$PROJECT_DIR/server/index.js"                           "$CMS_DIR/server/index.js"
echo "  ✓ server/index.js"

# Client
cp "$PROJECT_DIR/src/context/SiteSettings.tsx"             "$CMS_DIR/client/src/context/SiteSettings.tsx"
cp "$PROJECT_DIR/src/components/ThemeProvider.tsx"          "$CMS_DIR/client/src/components/ThemeProvider.tsx"
cp "$PROJECT_DIR/src/components/SEOHead.tsx"                "$CMS_DIR/client/src/components/SEOHead.tsx"
cp "$PROJECT_DIR/src/components/GoogleAnalytics.tsx"        "$CMS_DIR/client/src/components/GoogleAnalytics.tsx"
cp "$PROJECT_DIR/src/components/StructuredData.tsx"         "$CMS_DIR/client/src/components/StructuredData.tsx"
cp "$PROJECT_DIR/src/pages/AdminPage.tsx"                   "$CMS_DIR/client/src/pages/AdminPage.tsx"
echo "  ✓ client files"

# Commit and push CommonCMS
cd "$CMS_DIR"
git add -A
git commit -m "$MSG"
git push
echo "✅  CommonCMS updated and pushed."
