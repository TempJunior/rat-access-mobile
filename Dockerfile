FROM node:22-bookworm-slim

ARG NODE_ENV=production
ENV NODE_ENV=$NODE_ENV

EXPOSE 8081

WORKDIR /opt/rat-access-app/app

COPY package.json package-lock.json ./
RUN npm install

COPY . .

ENTRYPOINT ["npm", "run"]
CMD ["web"]