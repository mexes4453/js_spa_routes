// 01 : show the current directory path
console.log(__dirname);
console.log(__filename);

// eexported
const username = "mezie";

// This returns a bunch stuff for global export and access.
console.log(module);
// This object can be accessed in other module with the use of require keyword
// + to import them in the module where they will be used.
module.export = { username };


// 02 execute commands at interval of 1s.
setInterval( () => {
    console.log('hello world');
}, 1000);
