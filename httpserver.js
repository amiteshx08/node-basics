const http = require("http");
const server = http.createServer((req, res) => {
  if(req.url === '/') {
    res.write('hello from node');
    res.end();
  }
  else{
    res.write('you are using some other domain');
    res.end();
  }
});

server.listen("3000");
