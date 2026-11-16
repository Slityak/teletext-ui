# syntax=docker/dockerfile:1

# --- deps: dependencies live in the image only, never on the host -----------
FROM node:22-alpine AS deps
USER node
WORKDIR /app
COPY --chown=node:node package.json package-lock.json ./
COPY --chown=node:node ui/package.json ui/
COPY --chown=node:node demo/package.json demo/
RUN --mount=type=cache,target=/home/node/.npm,uid=1000,gid=1000 npm ci

# --- dev: Vite dev server; compose bind-mounts the sources over this copy ---
FROM deps AS dev
COPY --chown=node:node . .
EXPOSE 5173
CMD ["npm", "run", "dev", "-w", "@teletext/demo", "--", "--host", "0.0.0.0"]

# --- build: typecheck + production bundle -----------------------------------
FROM dev AS build
RUN npm run build

# --- prod: static bundle served by nginx ------------------------------------
FROM nginx:1.27-alpine AS prod
COPY --from=build /app/demo/dist /usr/share/nginx/html
EXPOSE 80
