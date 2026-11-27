const { writeFileSync } = require('fs')

for (let i = 0; i < 100000; i++)
{
    writeFileSync('../testdir/bigfile.txt', `hello world ${i}\n`, { flag: 'a'});
}

