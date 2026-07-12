import Book from "../models/library/book.models.js";

export const registerBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json({
            success:true,
            data:book
        })

    }
    catch(error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
        
    }
}