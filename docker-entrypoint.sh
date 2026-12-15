#!/bin/sh
set -e

echo "1/3 Syncing database schema with Prisma..."
npx prisma db push --skip-generate

echo "2/3 Running database seed..."
tsx prisma/seed.ts

echo "3/3 Starting Next.js production server..."
exec node server.js