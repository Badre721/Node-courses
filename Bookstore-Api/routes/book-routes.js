const express= require('express');

//book controllers functions
const{
    getAllBooks,
    getSingleBookById,
    addNewBook,
    updateBook,
    deleteBook,
    deleteAllBook}= require('../controllers/book-controller')
//create express router
const router = express.Router();

//all the routes that are related to books only

router.get('/get',getAllBooks);
router.get('/get/:id',getSingleBookById);
router.post('/add',addNewBook);
router.put('/update/:id',updateBook);
router.delete('/delete/:id',deleteBook);
router.delete('/delete',deleteAllBook);

module.exports= router;