import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: String,
    password: String
});

// ✅ Prevent overwrite error
const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;