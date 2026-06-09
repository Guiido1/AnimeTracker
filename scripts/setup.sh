#!/usr/bin/env sh
set -eu

echo "Installing AnimeTracker dependencies..."
npm install

echo "Generating Prisma client..."
npm run prisma:generate

echo "Run migrations with:"
echo "npm run prisma:migrate -- --name init"

echo "Seed data with:"
echo "npm run seed"
