const Book=require('../models/book')

const getAllBooks= async(req,res)=>{
    try{
        const allBooks=await Book.find({});
        if(allBooks?.length>0){
            res.status(200).json({
                success:true,
                message:'List of books fetched successfully',
                data:allBooks
            })
        }else{
            res.status(404).json({
                success:false,
                message:'No books found in collection'
            });
        }
    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'something went wrong Please try again'
        });
        
    }
}

const getSingleBookById= async(req,res)=>{
    try{
        const getCurrentBookId=req.params.id;
        const bookDetailsById=await Book.findById(getCurrentBookId);
        if(!bookDetailsById){
            res.status(404).json({
                success:false,
                message:'book with this Id is not found! Please try with diffrent Id!'
            });
        }else
        res.status(200).json({
            success:true,
            data:bookDetailsById,
        });
    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'something went wrong Please try again'
        });
    }
}

const addNewBook= async(req,res)=>{
    try{
        const newBookFromData=req.body;
        const newlyCreatedBook= await Book.create(newBookFromData)
        if(newBookFromData){
            res.status(200).json({
                success: true,
                message:'book added successfully !',
                data: newlyCreatedBook
            });
        }
    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'something went wrong Please try again'
        });
    }
}

const updateBook= async(req,res)=>{
    try{
        const getCurrentBookId=req.params.id;
        const newBookFromData=req.body;
        const updatedBook= await Book.findByIdAndUpdate(
            getCurrentBookId,
            newBookFromData,
            {
                new:true,
            }
        );
        if(!updatedBook){
            res.status(404).json({
                success:false,
                message:'book with this Id is not found! Please try with diffrent Id!'
            });
        }else
        res.status(200).json({
            success:true,
            message:'Book was updated sucessfully',
            data:updatedBook
        })

    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'something went wrong Please try again'
        });
    }
}
const deleteBook= async(req,res)=>{
    try{
        const getCurrentBookId= req.params.id;
        const deleteBookbyId= await Book.findByIdAndDelete(getCurrentBookId);
        if(!deleteBook){
            res.status(404).json({
                success:false,
                message:'Book not found with this Id'
            });
        }else
        res.status(200).json({
            success:true,
            data:deleteBookbyId
        })
    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'something went wrong Please try again'
        });
    }
}

const deleteAllBook= async(req,res)=>{
    try{
        const allBooks=await Book.find({})
        const deleteBooks= await Book.deleteMany({});
        if(allBooks?.length==0){
            res.status(404).json({
                success:false,
                message:'Sorry but the Bookstore does not contain any book to delete'
            });
        }else
        res.status(200).json({
            success:true,
            data:deleteBooks
        })
    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:'something went wrong Please try again'
        });
    }
}
module.exports={
    getAllBooks,
    getSingleBookById,
    addNewBook,
    updateBook,
    deleteBook,
    deleteAllBook
};