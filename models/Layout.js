import mongoose from "mongoose";

const layoutSchema = new mongoose.Schema({
  userId: String,
  sections: Array,
  elements: Object
});

export default mongoose.model("Layout", layoutSchema);
