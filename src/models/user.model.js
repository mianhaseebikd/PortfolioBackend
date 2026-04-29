import mongoose from "mongoose";

// // Password hashing before saving
// adminSchema.pre('save', async function () {
//     if (!this.isModified('password')) return;
//     this.password = await bcrypt.hash(this.password, 10);
// });

// // Method to Compare Passwords
// adminSchema.methods.comparePassword = async function (password) {
//     return bcrypt.compare(password, this.password);
// }
