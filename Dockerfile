FROM 616618033330.dkr.ecr.ap-northeast-2.amazonaws.com/node:alpine3.18

# For bash
#RUN apk update && apk add bash

RUN mkdir -p /usr/apps/toomic-webapp
WORKDIR /usr/apps/toomic-webapp

COPY package*.json /usr/apps/toomic-webapp/
#RUN npm install -g npm@9.8.1
RUN npm install

COPY . /usr/apps/toomic-webapp

# RUN chown -R node:node /usr/apps/toomic-webapp/
# USER node

RUN npm run build

EXPOSE 3030

CMD [ "npm", "start" ]
