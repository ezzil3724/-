const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
http.createServer(async (request,response)=>{
  try {
    const url = new URL(request.url,'http://localhost');
    const name = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    if (!/^[a-zA-Z0-9.-]+$/.test(name) || !types[path.extname(name)]) throw new Error('Not found');
    const body = await fs.readFile(path.join(__dirname,name));
    response.writeHead(200,{'Content-Type':types[path.extname(name)]}).end(body);
  } catch { response.writeHead(404).end('Not found'); }
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
