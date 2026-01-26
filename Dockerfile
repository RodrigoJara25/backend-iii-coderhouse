FROM node:23-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
# RUN npm install --omit=dev   (esto ignora las devDependencies)
COPY . .
EXPOSE 8080
CMD ["npm", "start"]