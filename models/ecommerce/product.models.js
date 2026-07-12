import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        productName: {
            type: String,
            required: true
        },
        description: {
            type: String,
            
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: Category,
            required: true
        },
        stock: {
            type: Number,

        },
        price: {
            type: Number,
            required: true
        }


    }
)

const Product = mongoose.model("Product", productSchema);

export default Product;