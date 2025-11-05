//asily upload images and videos to the cloud and automate smart manipulations 
// of those media without installing any other software. 
const cloudinary= require('cloudinary').v2;

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET,
    secure: true
});
module.exports=cloudinary;