const path = require('path')

console.log("\n\n=== Module -> path");
console.log(`platform path separator: (${ path.sep })`);

const filePath = path.join(__dirname, "04_tut_path.js")
console.log(filePath)

const baseFile = path.basename(filePath)
console.log(`base file: ${ baseFile }`)

const absPath = path.resolve(__dirname, __filename);
console.log(`absolute path: ${ absPath}`)

