
const fs=require('fs')

const os=require('os')
// console.log(fs);

// Async  Non-Blocking....request
// fs.writeFile('./test.txt','Hello World Async',()=>{});

//Sync Blockig.....request
// fs.writeFileSync('./test.txt','Hello World Sync')

// const result=fs.readFileSync("./contact.txt","utf-8")
// console.log(result);

// fs.readFile("./contact.txt","utf-8",(err,result)=>{
// if(err){
//   console.log('ERROR:',err);  
// }
// else{
//   console.log(result)
// }
// })

// fs.appendFileSync('./test.txt',`${Date.now()} hey there \n`)

// fs.copyFileSync('./test.txt','./copy.txt')
 
// fs.unlinkSync('./copy.txt')

// console.log(fs.statSync('./test.txt'));

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++Architecture+++++++++++++++++=
//Blocking
// console.log('1');

const result=fs.readFileSync('./contact.txt','utf-8')
// console.log(result);

// console.log('2');

// console.log('\n');


//Non-Blocking
// console.log('1');

fs.readFile('./contact.txt','utf-8',(err,result)=>{
  if(err){
    // console.log("ERROR:",err);
    
  }else{
    // console.log(result)
  }
})

// console.log('2');



//Default thread pool size= 4
//max?  core of cpu u have ex- 8 core cpu can have 8 threads

console.log(os.cpus().length)