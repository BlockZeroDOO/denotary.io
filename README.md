sudo apt-get install docker docker.io docker-compose -y
sudo service docker restart

!
git clone git@github.com:coffeio/globalforce.io.git --branch main /var/server/globalforce.io
cd /var/server/globalforce.io
git pull origin main

docker-compose -f ./dev.docker-compose.yml up -d --build
docker compose -f ./docker-compose.yml up -d --build

docker logs globalforceio-back-1 --follow
docker logs globalforceio-front-1 --follow

docker stop globalforceio-back-1
docker stop globalforceio-front-1

ln -fs /etc/nginx/sites-available/globalforce.io.conf /var/server/globalforce.io.conf

##### manual run

API_HOST=127.0.0.1 API_PORT=14701 REACT_APP_SYSTEM_ACCOUNT=eosio REACT_APP_VOTER_ACCOUNT=eosio
REACT_APP_SYSTEM_TOKEN_ACCOUNT=eosio.token REACT_APP_SYSTEM_TOKEN_DECIMAL=10000. REACT_APP_SYSTEM_TOKEN_NAME=NCH
REACT_APP_NODE_API_URI=https://history.globalforce.io
REACT_APP_MARKET_CHART="https://api.pancakeswap.info/api/v2/tokens/0xd7e1a99f1e0794195a532cb0cb641ddf51ddaf51"
REACT_APP_MARKET_CHART_MAIN="https://history.globalforce.io/v1/chain/get_table_rows?code=nch.price&scope=nch.price&table=prices&index_position=1&json=true&limit=1&lower_bound=eosio.token&upper_bound=eosio.token"
node index.js

# Для запуска

docker-compose up -d

# Для разработки

docker-compose -f ./dev.docker-compose.yml up -d
