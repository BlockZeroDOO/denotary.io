FROM node

ADD . .

RUN npm install
RUN npm run build

EXPOSE ${PORT}


CMD [ "npm", "run", "serve" ]