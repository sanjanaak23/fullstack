const { log } = require('console');
const { loadavg } = require('os');
const path=require('path');
console.log('1 SEPERATOR');

console.log(path.sep);

// console.log(process.env.PATH);
console.log('\n2 DELIMITER');
console.log(path.delimiter);

const filepat1= 'project\app\index.html';
const currentfilepath= __filename;
console.log('\n3 FILEPATH ');
console.log('current file path:',currentfilepath);

let basename= path.basename(currentfilepath);
console.log('\n4.1');
console.log('basename:',basename);
console.log('\n4.2');
console.log(path.basename(currentfilepath));
console.log('\n4.3');
console.log(path.basename(__filename));

let basenamewithoutext = path.basename(currentfilepath,'.js');
console.log('\n5.1');
console.log('basename without ext:',basenamewithoutext);
console.log('5.2');
console.log(path.basename(__filename,'.js'));

let dirname= path.dirname(currentfilepath);
console.log('\n6');
console.log('dirname:',dirname);

console.log('\n7');
console.log("extention name:", path.extname(currentfilepath));

console.log('\n8 PATH FROM OBJECT');
let objtopath=path.format({
    dir : 'public_html/homedir',
    base: 'index.html'
})
console.log('object to path:',objtopath);

console.log('\n9');
console.log("is absolute:", path.isAbsolute(currentfilepath));
console.log("is absolute:", path.isAbsolute('/user/home'));
console.log("is absolute:", path.isAbsolute('./user/home'));
console.log("is absolute:", path.isAbsolute('../user/home'));

console.log('\n10');
let pathtodir= path.join('/user','home','..','admin','file.txt');
console.log('path to dir:',pathtodir);

console.log('\n11 PATH PARSE');
console.log(path.parse(currentfilepath));

console.log('\n12');
console.log('relative path:', path.relative('/home/user/config','/home/user/js'));

console.log('\n13');
console.log('resolve:', path.resolve());
console.log('resolve:', path.resolve('src','../','public','./home'));

console.log('\n14');
console.log('normalise', path.normalize('/user//home///admin/file.txt'));
 
console.log(path.format({
  dir: 'public_html/homedir',
  base: 'index.html'
}));