# Frontend container image for the Vite-based HawksRFit client.
FROM node:22-alpine

WORKDIR /app

# Copy dependency manifests first to preserve Docker layer caching for installs.
COPY package*.json ./
RUN npm install

# Copy the remaining frontend source after dependencies are installed.
COPY . .

RUN npm run build

EXPOSE 5173

CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]
