const os= require('os');

console.log('cpu architecture:', os.arch());
console.log('free memory:', os.freemem());
console.log('total memory:', os.totalmem());
console.log('os default temp dir:', os.tmpdir());
console.log('network interfaces:', JSON.stringify(os.networkInterfaces()));

console.log('ENDIANESS:', os.endianness());
console.log('HOSTNAME:', os.hostname());
console.log('PLATFORM:', os.platform());
console.log('OS RELEASE:', os.release());
console.log('OS TYPE:', os.type());

