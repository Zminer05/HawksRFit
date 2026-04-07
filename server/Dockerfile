# Backend container image for the Express + Prisma API.
FROM node:20-alpine

WORKDIR /app

# Copy dependency manifests first to preserve Docker layer caching for installs.
COPY package*.json ./
RUN npm install

# Copy the remaining backend source after dependencies are installed.
COPY . .

EXPOSE 3000

# Generate Prisma client code, apply migrations, build TypeScript, then start the compiled server.
CMD ["sh", "-c", "npx prisma generate && npx prisma migrate deploy && npm run build && npm start"]
