const fs=require('fs');

// // 1  asynchronous way
// console.log('READ START');
// fs.readFile('input.txt', function(err, data){
//     if (err){
//         console.log('error:',err);
//         return err;
//     }
//     console.log('data:', data.toString());
//     console.log('READ END');
    
//     return data;
// } );
// console.log('OTHER STUFF');

// // 2 synchronous way
// var data= fs.readFileSync('input.txt');
// console.log('data:', data.toString());
// console.log('READ END');
// console.log('OTHER STUFF');

// 3 low level file operation READ
const buf= new Buffer(1024);
fs.open('input.txt', 'r+', function(err, fd){
    if(err){
        console.log('error in opening file', err);        
    }
    console.log('file open successfully!');
    fs.read(fd,buf,0,buf.length,0, function(err,data){
        if(err){
            console.log('error in reading file', err);        
        }
        console.log('data read from file:', data);
        console.log('data:', buf.slice(0,data).toString());

        fs.close(fd, function(err){
            if(err){
                console.log('error in closing file', err);         
            }else{
                console.log('file closed successfully!');
            }
        })
    })
});

// // 4 WRITE asynch
// console.log("START");
// fs.writeFile('input.txt', 'PW Skills', function(err){
//     console.log("enter funct  AND FIRST PRINT!!!!!!!!!");
//     if(err){
//         console.log('error in writing file', err); 
//         console.log('mid1');
        
//     }else{
//         console.log('file written successfully!');
//         console.log('MID2');
//     }
//     console.log('MID3');
// });
// console.log('END');


// // // 5 APPEND to file
// // fs.appendFile('input.txt', '-Sanjana Kumari', 'utf-8', function(err){
// //     if(err){
// //         console.log('error in appending file', err);         
// //     }
// //     console.log('file appended successfully!');
// // });

// // // 6 close file
// // fs.close(fs, function(err){
// //     if(err){
// //         console.log('error in closing file', err);         
// //     }
// //     console.log('file closed successfully!');
// // });

// // 7 delete file
// fs.unlink('input.txt', function(err){
//     if(err){
//         console.log('error in deleting file', err);
//     }else{
//         console.log('file deleted successfully!');
//     }
// });
