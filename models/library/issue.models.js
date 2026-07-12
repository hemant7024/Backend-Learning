import mongoose from "mongoose";

const issueSchema = new mongoose.Schema(
    {
        book: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Book",
            required: true
        },
        member: {
           type: mongoose.Schema.Types.ObjectId,
           ref: "User",
           required: true
        },
        issueDate: {
            type: Date,
            default: Date.now

        },
        returnDate: {
            type: Date,
            default: null
         

        },
        dueDate: {
            type: Date,
            required: true
        },
        status: {
           type: String,
           enum: ["borrowed", "returned"],
           default: "borrowed"
        },
        lateFee: {
            type: Number,
            default: 0,
            min: 0
        }
    },
    {
        timestamps: true
    }
)

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;