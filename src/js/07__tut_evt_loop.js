
const { readFile } = require('fs');
const path = require('path');

const fileDir = path.join(__dirname, "../testdir");
const fp5 = path.join(fileDir, 't5.txt');

//=============================================================================
// EVENT LOOP - asynchronous
//=============================================================================
// + Note that the callback functions are executed later. Note the executions
// * sequence order.

// Ex: 01
// execution sequence: 01
console.log("started a first task");


// execution sequence: 03
readFile( fp5, 'utf8', (err, result) => {
    if (err) 
    {
        console.log(err);
        return;
    } 
    console.log(result);
    console.log("complete the first task");
});

// execution sequence: 02
console.log("starting the next task");


