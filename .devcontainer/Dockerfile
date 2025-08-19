# Node LTS with VS Code devcontainer goodies
FROM mcr.microsoft.com/devcontainers/typescript-node:20

# Tools for packaging/testing extensions
USER root
RUN npm i -g @vscode/vsce @types/node

# (Optional) speed up npm a bit
RUN npm config set fund false && npm config set audit false

# Use non-root 'node' user provided by the base image
USER node