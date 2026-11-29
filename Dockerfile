FROM node:22-bookworm-slim

WORKDIR /app

COPY api/package.json api/package-lock.json ./
RUN npm install --global npm@11.17.0 \
	&& npm ci --strict-allow-scripts

COPY api/ ./

ENV NODE_ENV=development
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
