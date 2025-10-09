import mongoose from 'mongoose';

const userSchema = mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: {type: String, required: true},
    token: {type: String, required: true},
    favorites: {
        type: [
            {
                movieId: { type: String, required: true },
                title: String,
                addedAt: { type: Date, default: Date.now },
            },
        ],
        default: [],
    },
})

const User = mongoose.model('user', userSchema);

export default User;


