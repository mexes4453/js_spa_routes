// This session shows how a server can serve big files as chunks using streams
// + This achieve with the use of 'pipe' method of the fstream.
// 03:39:50 - https://www.youtube.com/watch?v=Oe421EPjeBE&t=10955s


const http = require('http')
const fs = require('fs')


const svr = http.createServer( (req, res) => {
    const fstream = fs.createReadStream( '../testdir/bigfile.txt', 'utf8');

    // on open - read file in chunks
    fstream.on('open', () => { 
        fstream.pipe(res)
    });

    // on error
    fstream.on('error', (err) => {
       res.end(err)
    });
    // 03:39:50 - https://www.youtube.com/watch?v=Oe421EPjeBE&t=10955s
});




svr.listen(5500)
