const http = require("http");
let count = 0;

const server = http.createServer(
  (req,res)=>{
    log();
    res.statusCode = 200;
    res.setHeader("Content-Type","text/plain");
    res.write("hello~ my first node code!\n");
    setTimeout(
      ()=>{
        res.end("OOOOOOkay!!!")
      }
    ,3000);
  }
);

function log() {
  count += 1;
  console.log(count);
}

server.listen(8000, () => {
  console.log("server on 8000");
});