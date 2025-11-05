const EventEmitter= require('events');

class MyCustomEmitter extends EventEmitter{
    constructor(){
        super();
        this.gretting= 'Hello';
    }
    greet(name){
        this.emit('greeting',`${this.gretting},${name}`);
    }
}
const myCustomEmitter= new MyCustomEmitter();
myCustomEmitter.on('greeting',(input)=>{
    console.log('Greeting event',input);
    
})
myCustomEmitter.greet('Badreddine Hajji');