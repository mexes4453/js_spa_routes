const os = require('os')


console.log("\n\n=== Module -> os");

// info about the current user
const user = os.userInfo()
console.log(user)

// mehtods returns the system uptime in seconds
console.log(`System uptime( ${os.uptime()}seconds )`);


const currentOs = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem()
};
console.log(currentOs);
