# syntax=docker.io/docker/dockerfile:1.7-labs

# ---- Stage 1: build alumni.ch.tudelft.nl from markdown source ----
FROM node:20-alpine AS alumni-build
WORKDIR /src
COPY alumni.ch.tudelft.nl/package.json alumni.ch.tudelft.nl/package-lock.json ./
RUN npm ci
COPY alumni.ch.tudelft.nl/ ./
RUN npx @11ty/eleventy

# ---- Stage 2: serve all sites via nginx ----
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html
RUN rm /etc/nginx/conf.d/default.conf

# Copy every sibling site verbatim, except the alumni source (built in stage 1)
COPY --exclude=alumni.ch.tudelft.nl . /usr/share/nginx/html
COPY ./nginx.conf /etc/nginx/conf.d/wisvch.conf

# Drop the generated alumni site in place
COPY --from=alumni-build /src/_site /usr/share/nginx/html/alumni.ch.tudelft.nl
