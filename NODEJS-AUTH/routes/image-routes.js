const express=require('express');
const authMiddleware=require('../middleware/auth-middleware')
const isAdminUser=require('../middleware/admin-middleware')
const uploadMiddleware=require('../middleware/upload_middleware')
const {uploadImageController,fetchImagesController}=require('../controllers/image_controller')

const router=express.Router()

//upload the image
router.post('/upload',
    authMiddleware,
    isAdminUser,
    uploadMiddleware.single('image'),
    uploadImageController);


//to get all images
router.get('/get',authMiddleware,fetchImagesController);
module.exports=router;