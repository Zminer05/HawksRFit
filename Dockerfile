# Frontend container image for the Vite-based HawksRFit client.
FROM node:20-alpine

WORKDIR /app

# Copy dependency manifests first to preserve Docker layer caching for installs.
COPY package*.json ./
RUN npm install

# Copy the remaining frontend source after dependencies are installed.
COPY . .

EXPOSE 5173

# Start the Vite dev server and bind to 0.0.0.0 so it is reachable from Docker.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
