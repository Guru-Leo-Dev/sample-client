const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
  text: String,
  completed: { type: Boolean, default: false },
});

const CardSchema = new mongoose.Schema(
  {
    userId: mongoose.Schema.Types.ObjectId,
    title: String,
    todos: [TodoSchema],
    bgColor: { type: String, default: "bg-white" },
    collapsed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Card", CardSchema);
