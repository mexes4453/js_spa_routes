// This session shows the use of events on server
const http = require('http')


// const svr = http.createServer( (req, res) => {
//    res.end('Welcome')
//});

// Previously, we use the function assigned on the createserver function.
// + Now we rely on the event system.
const svr = http.createServer()


// subscribe to events (event setup)
svr.on('request', (req, res) => {
    res.end('Welcome')
});


svr.listen(5500)
