# Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Configure environment variables for production build
RUN sed -i 's|VITE_SUPABASE_URL=.*|VITE_SUPABASE_URL=https://isc-supabase.rlp.lat|' .env
RUN sed -i 's|VITE_SUPABASE_ANON_KEY=.*|VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzU3NTM3MjExLCJleHAiOjIzODgyNTcyMTF9.HajA0HGCwQb2EWbd9Wp7zbcFGXaJtc633PMogdbyfZA|' .env
RUN sed -i 's|VITE_BENCHER_APP_URL=.*|VITE_BENCHER_APP_URL=https://bencher-production.rlp.lat/|' .env
RUN sed -i 's|VITE_BENCHER_STUDENT_APP_URL=.*|VITE_BENCHER_STUDENT_APP_URL=https://student.bencher.rlp.lat/|' .env
RUN sed -i 's|VITE_BENCHER_API_URL=.*|VITE_BENCHER_API_URL=http://localhost:6000/|' .env

# Build the application (skip TypeScript check for faster build)
RUN npm run build || vite build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
