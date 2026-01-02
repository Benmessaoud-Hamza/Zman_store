# ---------- Build stage ----------
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# 🔴 OBLIGATOIRE : déclarer les ARG
ARG VITE_API_URL

# Injecter dans l'environnement du build
ENV VITE_API_URL=$VITE_API_URL

# Debug 
RUN echo "Building with:" \
    && echo "VITE_API_URL=$VITE_API_URL"

RUN npm run build

# ---------- Runtime ----------
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
