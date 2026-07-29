From node:24-alpine

WORKDIR /myapp


COPY package*.json .
RUN npm install

COPY . .

CMD ["node", "index.js"]
