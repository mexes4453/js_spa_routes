// Streams are used for reading very big files in chunks
// they also have events which can be setup and emitted

const { createReadStream } = require('fs')


const stream = createReadStream('../testdir/bigfile.txt', {
    highWaterMark: 80000,
    encoding: 'utf8'
})
// default chunk size is 64kb
// last buffer - remainder
// highWaterMark - control size
// const stream = createReadStream('../testdir/bigfile.txt', { highWaterMark: 90000 })
// const stream = createReadStream('../testdir/bigfile.txt', { encoding: 'utf8' })


stream.on('data', (result) => { 
    console.log(result)
});

stream.on('error', (err) => {
    console.log(err)
});
