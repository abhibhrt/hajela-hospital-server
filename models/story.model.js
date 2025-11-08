import mongoose from 'mongoose';

const storySchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true
    },
    public_id: {
      type: String,
      required: true,
      trim: true
    },
    resource_type: {
      type: String,
      enum: ['image', 'video'],
      default: 'image'
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    expireAt: {
      type: Date,
      required: true
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 200
    }
  },
  { timestamps: true }
);

storySchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('story', storySchema);