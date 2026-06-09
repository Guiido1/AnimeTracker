Write-Host "Installing AnimeTracker dependencies..."
npm install

Write-Host "Generating Prisma client..."
npm run prisma:generate

Write-Host "Run migrations with:"
Write-Host "npm run prisma:migrate -- --name init"

Write-Host "Seed data with:"
Write-Host "npm run seed"
