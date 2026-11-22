// This session demonstrates the creation of async functions using promise
// This is an improvement of 10__tut_async_func.js
// This version takes a function and make it to return a promise using util module
// This implies that the getText function is not required anymore.

const util = require('util')
const { readFile, writeFile } = require('fs')
const path = require('path');

const readFilePromise = util.promisify(readFile)
const writeFilePromise = util.promisify(writeFile)

/**
const getText = (path) => {
   return new Promise( (resolve, reject) => { 
              readFile(path, 'utf8', (err, data) => { 
                 if (err)
                 {
                     reject(err);
                 }
                 else
                 {
                     resolve(data);
                 }
              });
          });
}
*/

const fileDir = path.join(__dirname, "../testdir");
const fp1 = path.join(fileDir, 't1.txt');
const fp2 = path.join(fileDir, 't2.txt');
const fp5 = path.join(fileDir, 't5.txt');

// Note that a promise is returned from the function getText.
// + This allows command chaining (.then and .catch)
// + It should be called with await keyword.

/**
getText( fp5 )
    .then( result => console.log(result) )
    .catch( err => console.log(err) );
*/

// + The use of await keyword is appropriate to call function that returns promise
// + Also note that functions should be declared as async if they use the await 
// - keyword within it.
// : now we use the promisfied functions
const start = async () => {
    try
    {
        // read file
        const first = await readFilePromise( fp1, 'utf8' );
        const second = await readFilePromise( fp2, 'utf8' );
        // write file
        await writeFilePromise( fp5, `WRITE_FILE: ${first} ${second}` );
        console.log(first, second);
    }
    catch (error)
    { 
        console.log(error);
    }
}

start();
