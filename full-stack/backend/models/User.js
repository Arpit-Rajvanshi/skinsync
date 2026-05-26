/* models/User.js */
import mongoose from "mongoose";
import bcrypt   from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name:     { type: String, trim: true },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    email:    { type: String, lowercase: true, trim: true, default: "" },
    password: { type: String, required: true, minlength: 6 },
  },
  { timestamps: true }
);

/* Hash password before save */
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

/* Compare plain text vs hash */
userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

export default mongoose.model("User", userSchema);
