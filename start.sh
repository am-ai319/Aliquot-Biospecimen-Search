#!/bin/bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

if [ ! -d ".venv" ]; then
  echo "Setting up Python environment..."
  python3 -m venv .venv
  .venv/bin/pip install -q flask gunicorn
fi

echo "Starting Aliquot Search Tool at http://localhost:8080"
open http://localhost:8080 2>/dev/null || true
exec .venv/bin/python3 app.py
