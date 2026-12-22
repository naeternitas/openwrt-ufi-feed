#!/bin/sh
# Rebuilds prebuilt/ufi-lcd-aarch64 from src/ (needs Go 1.24 or newer on this machine, nothing else) and refreshes its
# checksum. The OpenWrt package installs that file, so the image build needs no Go.
#   sh build-prebuilt.sh
set -e
cd "$(dirname "$0")/src"
CGO_ENABLED=0 GOOS=linux GOARCH=arm64 go build -trimpath -buildvcs=false -ldflags="-s -w" -o ../prebuilt/ufi-lcd-aarch64 .
cd ../prebuilt
sha256sum ufi-lcd-aarch64 > SHA256SUMS
cat SHA256SUMS
