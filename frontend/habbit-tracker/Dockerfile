FROM node:20-alpine

WORKDIR /app

# Copy package files first to leverage Docker's layer caching
COPY package*.json ./

RUN npm install

# Copy the rest of the frontend code
COPY . .

EXPOSE 5173

# Vite requires the --host flag to be accessible from outside the Docker container
CMD ["npm", "run", "dev", "--", "--host"]
