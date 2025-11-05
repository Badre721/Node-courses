const path= require('path');

// Directory name: /home/bader/Desktop/LESSON-Node.JS-Basics/4.Path-module
console.log("Directory name:",path.dirname(__filename));

// file name index.js
console.log("file name", path.basename(__filename));

// file extension .js
console.log("file extension", path.extname(__filename));

//joined path /user/document/node/projects
const joinPath=path.join('/user', 'document','node','projects');
console.log("joined path",joinPath);

//resolve path /home/bader/Desktop/LESSON-Node.JS-Basics/4.Path-module/user/document/node/projects
const resolvePath= path.resolve('user', 'document','node','projects');
console.log("resolve path",resolvePath);

//normalize path /user/node/project
const normalizePath=path.normalize('/user/.document/../node/project');
console.log("normalize path",normalizePath);
