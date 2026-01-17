import { Schema, model } from "mongoose";

const betSchema = new Schema(
  {
    date: {
      type: String,
      required: true,
    },
    match: {
      type: String,
      required: true,
    },
    stake: {
      type: String,
      required: true,
    },
    odds: {
      type: String,
      required: true,
    },
    outcome: {
      type: String,
      enum: ["pending", "win", "loss"],
      default: "pending",
    },
    pnl: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const Bet = model("Bet", betSchema);

export default Bet;
