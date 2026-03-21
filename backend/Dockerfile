FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package files first to leverage Docker's layer caching
COPY package*.json ./

# Install dependencies (use npm ci if you have a package-lock.json for exact versions)
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port your app runs on (update if your app uses a different port)
EXPOSE 3000

# Start the application
CMD ["npm", "start"]