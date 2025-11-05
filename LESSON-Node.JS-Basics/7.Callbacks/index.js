const fs=require('fs');

function person(name,callBackFn){
    console.log(`Hello ${name}`);
    callBackFn();
    
}
function adress(){
    console.log('Tunisia');
    
}
person('Badreddine Hajji',adress);

fs.readFile('input.txt','utf8',(err,data)=>{
    if (err){
        console.error('Error reading file',err);
        return
    }
    console.log(data);
    
});