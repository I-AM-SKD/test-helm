FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

# Install dependencies first so this layer is cached until they change.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY index.js ./
COPY public ./public

USER node
EXPOSE 3000
CMD ["node", "index.js"]
