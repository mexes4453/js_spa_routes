const http = require('http')

const server = http.createServer( (req, res) => {
    //res.writeHead(200, { 'content-type': 'text/plain'});
    //res.write('<h1>home page</h1>')
    //res.end()
    const url = req.url;

    // homepage
    if (url === '/')
    {
        res.writeHead(200, { 'content-type': 'text/html'});
        res.write('<h1>home page</h1>')
        res.write("Welcomoe to our home page")
        res.end()
    }
    // about page
    else if (req.url === '/about')
    {
        res.writeHead(200, { 'content-type': 'text/html'});
        res.write('<h1>about page</h1>')
        res.end()
    }
    // 404 - page not found
    else
    {
        res.writeHead(404, { 'content-type': 'text/html'});
        res.write('<h1>page not found </h1>');
        res.write('<a href="/">home</a>');
        res.end();
    }
})


server.listen(5000)
