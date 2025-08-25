FROM node:20-slim

WORKDIR /app

# Install pnpm first
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy manifest files and install
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Copy the rest of the app
COPY . .

EXPOSE 3000
CMD ["pnpm","dev","--port","3000","--hostname","0.0.0.0"]
