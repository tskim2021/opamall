#!/bin/bash
set -euo pipefail
export PROJECT_ROOT="$(cd "$PODS_ROOT/../.." && pwd -P)"
if [[ -f "$PODS_ROOT/../.xcode.env.local" ]]; then
  source "$PODS_ROOT/../.xcode.env.local"
fi
case "$BUNDLE_FORMAT" in
  shallow) resource_dest="$CONFIGURATION_BUILD_DIR/EXConstants.bundle" ;;
  deep) resource_dest="$CONFIGURATION_BUILD_DIR/EXConstants.bundle/Contents/Resources" ;;
  *) echo "Unsupported bundle format: $BUNDLE_FORMAT" >&2; exit 1 ;;
esac
mkdir -p "$resource_dest"
bash "$PODS_TARGET_SRCROOT/../scripts/with-node.sh" \
  "$PODS_TARGET_SRCROOT/../scripts/getAppConfig.js" "$PROJECT_ROOT" "$resource_dest"
