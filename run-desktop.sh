#!/bin/bash
# Mock Interview Desktop App

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HTML_FILE="$APP_DIR/mock-interview.html"

# Check if Chrome is available
if command -v google-chrome &> /dev/null; then
    google-chrome --app="file://$HTML_FILE" --window-size=1000,700 --disable-web-security --user-data-dir=/tmp/mock-interview-chrome
elif command -v chromium-browser &> /dev/null; then
    chromium-browser --app="file://$HTML_FILE" --window-size=1000,700 --disable-web-security --user-data-dir=/tmp/mock-interview-chrome
elif command -v firefox &> /dev/null; then
    firefox --new-window "file://$HTML_FILE"
else
    echo "No suitable browser found. Please install Chrome, Chromium, or Firefox."
    exit 1
fi