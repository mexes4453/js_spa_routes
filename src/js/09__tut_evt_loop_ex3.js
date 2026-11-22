//=============================================================================
// EVENT LOOP - asynchronous
//=============================================================================
// + Note that the callback functions are executed later. Note the executions
// * sequence order.

// Ex: 03
// execution sequence: 02
setInterval( () => {
    console.log("hello world");
}, 2000); 

// execution sequence: 01
console.log("I will run first ");

// press ctrl + c to stop execution

