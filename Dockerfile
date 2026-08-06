# Base Image
FROM node:22-alpine

# Working Directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Build NestJS application
RUN npm run build

# Expose application port
EXPOSE 3000

# Start application
CMD ["npm", "run", "start:prod"]