import mongoose from "mongoose";
const studentSchema = new mongoose.Schema({
    firstName: {
        type:String,
        required:true,
        trim:true
    },
    lastName: {
        type:String,
        trim:true

    },
    email: {
        type:String,
        unique:true,
        lowercase:true,
        required:true,
    },
    rollNo: {
        type:String,
        required:true,
        unique:true
    },
    mobNo: {
        type:String,
        required:true,
        unique:true,
    },
    dateOfBirth: {
        type:Date
    },
    avatar: {
    type:String,
    default:""
    },
    course: {
        type:String,
        required:true
    },
    semester: {
        type:Number,
        required:true
    },
    isActive: {
        type:Boolean,
        default:true
    },
},
{
    timestamps:true
}
)

const Student = mongoose.model("Student", studentSchema);

export default Student;