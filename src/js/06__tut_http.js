const http = require('http')
const server = http.createServer( (req, res) => {
    if (req.url === '/')
    {
        res.write("Welcomoe to our home page")
        res.end()
    }
    else if (req.url === '/about')
    {
        res.end("Here is a short history")
    }
    else
    {
        res.end(`<h1>Ooops!</h>
                 <p>Page not found</p>
                 <a href="/">back home</a>`)
    }
   
})


server.listen(5000);


