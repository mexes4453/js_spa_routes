//=============================================================================
// EVENT LOOP - asynchronous
//=============================================================================
// + Note that the callback functions are executed later. Note the executions
// * sequence order.
// Ex: 02
// execution sequence: 01
console.log("Ex02: first");

// execution sequence: 03
setTimeout( () => {
    console.log("Ex02: second");
}, 0);

// execution sequence: 02
console.log("Ex02: third");
 
