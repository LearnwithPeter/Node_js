const express=require('express')
const app=express()

app.get('/',(req,res)=>{
  res.send('Hello Home Page')
})
app.get('/about',(req,res)=>{
  res.send('This is About Page'+' hey '+req.query.myname+' and your age is '+req.query.age)
})

app.listen(8000,()=>console.log('Server Started')); 




//not need because of express
// const myserver=http.createServer(app);
// const http=require('http')
// const url=require('url')
// const fs=require('fs')
// const myhandler=function(req,res){
  
//   if(req.url==="/favicon.ico") return res.end();
//   const log=`${req.method} ${Date.now()}  ${req.url}: New Request Recived\n`
//   const myurl=url.parse(req.url,true)
  
  
//   fs.appendFile('log.txt',log,(err,data)=>{
  
  
//     switch (myurl.pathname) {
    
//       case '/':
//         if(req.method==='GET') res.end('Homepage')
//       break;
    
//       case '/about':
//       const username=myurl.query.myname
//       const userid=myurl.query.userid

//       res.end(`Hi, ${username}\nyour ID is ${userid}`)
//     break;
    
//     case'/search':
//       const search = myurl.query.search_query
//       res.end(`you have searched for ${search}`)
//       break;
//     case'/signup':
//     if (req.method==="GET") res.end("this is the signup form")
//     else if(req.method==="POST"){
//       //DB query
//       res.end("sucsses")
//     }
//     default:
//       res.end('404 Page Not Found')
       
//   }
    
//   })
  
// }