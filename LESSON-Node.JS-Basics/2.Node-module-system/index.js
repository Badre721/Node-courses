//module.exports -> export
//require -> import

const firstModule=require('./first-module'); // import a from './ddf'
console.log(firstModule.add(10,20));

//log the error if I divide by 0
try{
    console.log('trying to divide by zero');
    let result=firstModule.divide(10,0)
    console.log(result," is the result");
    
    

}catch(error){
    console.log("Caught an error",error.message);
    

}

// //Mpdule wrapper
// (
//     function(exports,require,module,__filename,__dirname){
//         //your module code goes here
//     }
// )
