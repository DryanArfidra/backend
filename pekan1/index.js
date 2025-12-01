import http from 'http'
import hello from './hello.js';
import moment from 'moment';
import orang from './orang.js';
import kota from './kota.js';
import makanan from './makanan.js';
import mobil from './mobil.js';
import motor from './motor.js';
import handphone from './handphone.js';
import laptop from './laptop.js';
import fashion from './fashion.js';

const server = http
    .createServer((req, res) => {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.write(moment().calendar());
        const url = req.url;
        if (url === "/") {
            res.write(hello()+ "\n")
        }else if (url === "/orang"){
            res.write(orang())
        }else if (url === "/kota"){
            res.write(kota())
        }else if (url === "/makanan"){
            res.write(makanan())
        }else if (url === "/minuman"){
            res.write(minuaman())
        }else if (url === "/mobil"){
            res.write(mobil())
        }else if (url === "/motor"){
            res.write(motor())
        }else if (url === "/handphone"){
            res.write(handphone())
        }else if (url === "/laptop"){
            res.write(laptop())
        }else if (url === "/handphone"){
            res.write(handphone())
        }else if (url === "/fashion"){
            res.write(fashion())
        }
        else {
            res.write(JSON.stringify({
                message: "404 Not Found"
            }))
        }
        res.end();
    })
    .listen(5000, () => {
        console.log("server running at http://localhost:5000")
    });