import http from 'node:http';
import fs from 'node:fs';
const path='/aleppo-history/';
http.createServer((req,res)=>{
  const url=new URL(req.url,'http://127.0.0.1');
  let file=url.pathname.slice(path.length)||'index.html';
  if(!url.pathname.startsWith(path)||!/^([a-z0-9-]+\/)?[\w-]+\.(html|css|js|webp|svg|ttf|xml|txt|json)$/i.test(file)){res.writeHead(404).end();return}
  fs.readFile(new URL('../'+file,import.meta.url),(err,data)=>{
    if(err){res.writeHead(404).end();return}
    res.setHeader('Content-Type',({html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',ttf:'font/ttf',xml:'application/xml',webp:'image/webp',txt:'text/plain',json:'application/json'})[file.split('.').pop()]);
    res.end(data)
  })
}).listen(8537,'127.0.0.1',()=>console.log('http://127.0.0.1:8537'+path));

