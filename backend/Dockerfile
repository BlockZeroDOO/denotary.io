FROM node

WORKDIR /app

ADD . .

RUN npm install

EXPOSE ${API_PORT}

CMD [ "node", "index.js" ]