# Stage 1: Build the React app
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the app
RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:alpine

# Copy built files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy markdown files to be served as static assets
# These will be mounted as a volume in docker-compose
RUN mkdir -p /usr/share/nginx/html/subjects

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
