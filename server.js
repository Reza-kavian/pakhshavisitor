const http = require('http');
const next = require('next');

// const port = 3000;  //zare_nk_041105_commented(baraye manovr dashtan dar server,masalan hamin projeh ra ba do port dar abrarvan dar do damaneye motefavet start konim)
const port = process.env.PORT || 3000;  //zare_nk_041105_added(baraye manovr dashtan dar server,masalan hamin projeh ra ba do port dar abrarvan dar do damaneye motefavet start konim)
////zare_nk_041105_nokteh(age mostaghim dar file server.js damaneye morede nazar dar server, code bala ro ehmal konim,baraye emal shodan dar localhoste server dastoore pm2 restart pm2Name
// kafi nist va bayad pm2Name ro delete kard sepas mojaddad ijad kard. chon restart baraye tagheire sourcecode haye barname javab mideh vali baraye tagheire env javab nemideh)
const dev = false; // چون production هست
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  http.createServer((req, res) => {
    handle(req, res);
  }).listen(port, '0.0.0.0', (err) => {
    if (err) throw err;
    console.log(`> Ready on http://0.0.0.0:${port}`);
  });
});
