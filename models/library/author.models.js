import mongoose from "mongoose";

const authorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            required: true
        },
        age: {
            type: String,
            required: true
        },
        dateOfBirth: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
)

const Author = mongoose.model("Author", authorSchema);
export default Author;