import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      default: '',
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
    },
    profile: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    education: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    skills: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    exams: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    health: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    timeManagement: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
    strict: false, // Allows flexible document expansion for custom dashboard objects
  }
);

const User = mongoose.model('User', userSchema);

export default User;
