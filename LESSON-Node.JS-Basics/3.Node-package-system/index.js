const lodash= require('lodash');

const names= ['badreddine','achref','aziz','hamza'];
const capitilize =lodash.map(names,lodash.capitalize);
console.log(capitilize);
