require('dotenv').config();
const http = require('http');
const app = require('./app');
const port = 5050;

const svr = http.createServer(app);
svr.listen(port,
    ()=>(console.log("server is up")));


