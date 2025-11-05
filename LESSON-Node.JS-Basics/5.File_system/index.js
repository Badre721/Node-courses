const fs =require('fs');
const path=require('path');

// create new folder named data if there is not existed before
const dataFolder =path.join(__dirname,"data")
if(!fs.existsSync(dataFolder)){
    fs.mkdirSync(dataFolder);
    console.log("data folder created");  
}

//sync way of creating the file and write a start text
const filePath= path.join(dataFolder,'exemple.txt');
fs.writeFileSync(filePath,'Hello from Badreddine');
console.log('file created successfully');

//sync read text the text inside the file with the this file path
const readContentFromFile=fs.readFileSync(filePath,'utf8');
console.log('File content: ',readContentFromFile);

//sync add a new line text or content to the exmple.txt with this file path
fs.appendFileSync(filePath,'\nThis a new ligne added to that file');
console.log('new file contant added');

//async way of creating a file and write a content inside in same time
const asyncFilePath= path.join(dataFolder,'async-exemple.txt');
fs.writeFile(asyncFilePath,'Hello async from Badreddine',(err)=>{
    if(err) throw err;
    console.log('Async file is created successfully');
    //async read text the text inside the file
    fs.readFile(asyncFilePath,'utf8',(err,data)=>{
        if (err) throw err;
        console.log('Async file content:',data);
       //async add a new line text or content to the file
        fs.appendFile(asyncFilePath,'\nthis is another line add to the asyn file',(err)=>{
            if (err) throw err;
            console.log('New line added to async file');
            fs.readFile(asyncFilePath,'utf8',(err,updateData)=>{
                if (err) throw err;
                console.log('Async file content:',updateData);

            }) 
        }) 
    });
    
});