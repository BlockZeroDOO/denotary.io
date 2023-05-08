FROM node

ADD . .

RUN npm install
# Key for redeploy
RUN npm run build

EXPOSE ${PORT}


CMD [ "npm", "run", "serve" ]