// This session demonstrates the creation of async functions using promise

const { readFile } = require('fs')
const path = require('path');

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

const fileDir = path.join(__dirname, "../testdir");
const fp5 = path.join(fileDir, 't5.txt');
const fp1 = path.join(fileDir, 't1.txt');
const fp2 = path.join(fileDir, 't2.txt');

// Note that a promise is returned from the function getText.
// + This allows command chaining (.then and .catch)
// + It should be called with await keyword.

getText( fp5 )
    .then( result => console.log(result) )
    .catch( err => console.log(err) );

// + The use of await keyword is appropriate to call function that returns promise
// + Also note that functions should be declared as async if they use the await 
// - keyword within it.
const start = async () => {
    try
    {
        const first = await getText( fp1 );
        const second = await getText( fp2 );
        console.log(first, second);
    }
    catch (error)
    { 
        console.log(error);
    }
}

start();
