#!/usr/bin/env bash
# Serverda ilovani yig'ish: React → dist, Django → static va baza
set -o errexit
cd frontend && npm ci && npm run build && cd ..
cd backend
pip install -r requirements.txt
python manage.py collectstatic --noinput
python manage.py migrate --noinput
