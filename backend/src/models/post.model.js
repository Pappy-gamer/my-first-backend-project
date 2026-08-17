// import { type } from "chai/lib/chai/utils";
import mongoose, { Schema } from "mongoose";

const postSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      requied: true,
      trim: true,
    },

    age: {
      type: Number,
      requied: true,
      min: 1,
      max: 150,
    },
  },

  {
    timeseries: true,
  },
);

export const Post = mongoose.model("Post", postSchema);
