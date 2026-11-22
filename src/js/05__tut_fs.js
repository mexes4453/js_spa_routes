// This import style is similar to python style
// from fs import readFileSync, writeFileSync 
const { readFileSync, writeFileSync, readFile, writeFile } = require('fs');
const path = require('path');

// alternatively.
// import all the module content as an object and access all 
// + attributes and methods from it.
// const fs = require('fs');
// fs.readFileSync(...

const fileDir = path.join(__dirname, "../testdir");

// ===========================================================
// Read from file - sync
// ===========================================================
const fp1 = path.join(fileDir, 't1.txt');
console.log(fp1);
const f1 = readFileSync(fp1, 'utf8'); 


const fp2 = path.join(fileDir, 't2.txt');
console.log(fp2);
const f2 = readFileSync(fp2, 'utf8'); 

// show contents
console.log(f1, f2)



// ===========================================================
// Write to file. - sync
// ===========================================================
// Create a file if does not exist and overwrite the contents
const fp3 = path.join(fileDir, 't3.txt');
writeFileSync( fp3, `result: ${f1}, ${f2}`)
console.log("showing file t3.txt")
console.log( readFileSync(fp3, 'utf8')); 

// Create a file if it does not exist and append to it
const fp4 = path.join(fileDir, 't4.txt');
writeFileSync( fp4, `result: ${f1}, ${f2}`, { flag: 'a' })
console.log("showing file t4.txt")
console.log( readFileSync(fp4, 'utf8')); 

               

// ===========================================================
// Read to file. - async
// ===========================================================
console.log("\n\n===> showing file t4.txt - async read")
console.log( readFileSync(fp4, 'utf8')); 

const fp5 = path.join(fileDir, 't5.txt');
readFile( fp1, 'utf8', (err, result) => {
    if (err) 
    {
        console.log(err);
        return;
    }
    const first = result;
    readFile( fp2, 'utf8', (err, result) => {
        if (err) 
        {
            console.log(err)
            return;
        }
        const second = result;
        writeFile(fp5, 
           `async-result: ${first}, ${second}`,
           (err, result) => {
               if (err) 
               {
                    console.log(err)
                    return;
               }
         });
    });
    console.log(result);
});
