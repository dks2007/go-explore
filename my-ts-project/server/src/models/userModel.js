// import { model, Schema } from 'mongoose';
import moongoose from 'mongoose';

const userSchema = new moongoose.Schema(
  {
    username: { type: String, required:true ,trim: true },
    email: { type: String, unique: true, required: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
);

userSchema.set('toJSON', {
  virtuals: true,
  transform(_doc,ret) {
    delete ret.password;
    return ret;
  }
})

export const User = moongoose.model('User', userSchema);