const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        select: false
    },
    role: {
        type: String,
        enum: ['candidate', 'employer', 'admin'],
        default: 'candidate'
    },
    accountStatus: {
        type: String,
        enum: ['active', 'suspended'],
        default: 'active'
    }
},
{
    timestamps: true
}
)

const User = mongoose.model('User', userSchema)

module.exports = User
