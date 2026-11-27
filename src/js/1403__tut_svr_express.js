// This demonstrate the use of express 
// methods: GET POST PUT DELETE
// + GET www.store.com/api/orders => get all orders
// + POST www.store.com/api/orders => place and order (send data)
// + GET www.store.com/api/orders/:id => get single order (path params)
// + PUT www.store.com/api/orders/:id => update specific order (params + send data)
// + DELETE www.store.com/api/orders/:id => delete order (path params)
// Express methods: get, post, put, delete, all, use, listen

const express = require('express');
const svr = express()

// execute callback function to respond to user request.
svr.get('/', (req,res) => {
    res.status(200).send('Home Page')
    console.log("new user visited our page today");
})


svr.get('/about', (req,res) => {
    res.status(200).send('About Page')
})

// Responds to all request (get, put, post, delete)
// + In this case, it will handle any unhandle request which are not
// + handled by the predecessor handlers.
svr.all('/{*all}', (req,res) => {
    res.status(404).send('<h1>resource not found</h1>')
})

const port=5000;
svr.listen(port, ()=>{
    console.log(`Server is listening on port ${port}...`)
})



