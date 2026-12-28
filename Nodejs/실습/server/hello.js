// const http = require("http");
// let count = 0;

// const server = http.createServer(
//     (req, res) => {
//         log();
//         res.statusCode = 200;
//         res.setHeader("Content-Type", "text/plain");
//         res.write("DO YOU KNOW DO?")
//         setTimeout(
//             () => {
//                 res.end("I KNOW DO!!!!!");
//             }
//             ,3000);
//     }
// )

// function log() {
//     count += 1;
//     console.log(count);
// }

// server.listen(8000, () => {
//     console.log("Hello we believe in DO!!!!!!!");
// });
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
        res.end("Node.js!!!")
      }
    ,3000);
  }
);

function log() {
  count += 1;
  console.log(count);
}

server.listen(3000, () => {
  console.log("server on 3000");
});