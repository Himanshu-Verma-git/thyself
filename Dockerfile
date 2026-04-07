FROM node:20-alpine

# Set to production
ENV NODE_ENV=production

WORKDIR /usr/src/app

# Install dependencies first for better caching
COPY package*.json ./
RUN npm install --only=production

# Copy remaining files
COPY . .

# Set permissions for the content directory (which will be mounted)
# Alpine's node image already has a 'node' user (uid 1000)
RUN chown -R node:node /usr/src/app

# Use non-root user
USER node

EXPOSE 3000

CMD ["node", "server/index.js"]
