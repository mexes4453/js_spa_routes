const express = require("express");
const path = require("path");

const svr = express();

const pathProjDir = path.resolve(__dirname, "../..")
console.log(__dirname);
console.log(pathProjDir);


// ---------------------------------------------------------------------
//   Middleware definition 
// ---------------------------------------------------------------------
// A middleware is any function that has the objects as arguments usually 
// + ( req, res, next) for request, response and next respectively.
// + and calls the next object within it.
// + The next object usually would be function following the middleware
// + in the "get" method.
function FUNC__Middleware1( objReq, objRes, objNext )
{
    console.log("This is a middleware 1. global");
    objReq.reqNbr = 504; // add a variable to the request object.

    // calling this obj triggers the call of the next function following this
    // + in the arguments of "get" methods.
    objNext(); 
}

function FUNC__Middleware2( objReq, objRes, objNext )
{
    console.log("This is a middleware 2. global");
    console.log(`Error code: ${objReq.reqNbr}`);

    const errObj = new Error('I am an error');

    // calling this obj triggers the call of the next function following this
    // + in the arguments of "get" methods.
    // + In this case the next function called is expected to handle the err.
    objNext(errObj); 
}


// An error handler middleware is any function that has the objects as arguments
// + usually ( err, req, res, next) for request, response and next respectively.
function FUNC__ErrHandler( err, req, res, next)
{

    //if (err)
    //{
    //    res.send('<h1> There was an error, please try again </h1>');
    //}
    res.json({ err: err });
}



function FUNC__Middleware3( objReq, objRes, objNext )
{
    console.log("This is a middleware 3. route specific");

    // calling this obj triggers the call of the next function following this
    // + in the arguments of "get" methods.
    objNext(); 
}



// ---------------------------------------------------------------------
//   Response definition 
// ---------------------------------------------------------------------
function serveFile( objReq, objRes, objNext )
{
    console.log("Serving file for requested route");
    objRes.sendFile(path.join(pathProjDir, "templates", "index.html"));
}


// =====================================================================
//   Configuration
// =====================================================================
// Note that the use method is used to register middlewares for global usage.
// + Middlewares are called in their registered sequence.
// middleware to server static files.
svr.use("/static", express.static(path.join(pathProjDir, "public")));
svr.use(FUNC__Middleware1);
//svr.use(FUNC__Middleware2);

// register error handler middleware as the the last in sequence.
svr.use(FUNC__ErrHandler);
//-----------------------------------------------------------------------



// ---------------------------------------------------------------------
// Routes handling
// ---------------------------------------------------------------------
// This wildcard will match all and any urls request from clients.
// "all" is just a name assigned to it.
// option 1
/**
svr.get("/{*all}", (req, res) => {
    res.sendFile(path.join(pathProjDir, "templates", "index.html"));
})
*/
// option 2
/**
 * Note that the get methods allows user to pass in multiple function
 * objects after the path is defined. */
svr.get("/{*all}", FUNC__Middleware3, serveFile);










const portNbr = 5500;
svr.listen(process.env.PORT || portNbr , () => {
    console.log("Server running...", portNbr );
});
