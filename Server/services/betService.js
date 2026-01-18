import Bet from "../models/betModel.js";

const betService = {
  async getAllBets() {
    const bets = await Bet.find().lean();
    return bets.map((bet) => ({ ...bet, id: bet._id.toString() }));
  },

  async addBet(newBet) {
    const savedBet = await Bet.create(newBet);
    return { ...savedBet.toObject(), id: savedBet._id.toString() };
  },

  async updateBet(id, updateData) {
    const { outcome } = updateData;

    const bet = await Bet.findById(id);

    if (!bet) throw new Error("Bet not found");

    let pnl;

    if (outcome === "win") {
      pnl = bet.stake * (bet.odds - 1);
    } else {
      pnl = -bet.stake;
    }

    const updateBet = await Bet.findByIdAndUpdate(
      id,
      {
        outcome: outcome,
        pnl: pnl,
        updatedAt: new Date(),
      },
      { new: true, runValidators: true }
    ).lean();

    return { ...updateBet, id: updateBet._id.toString() };
  },

  async removeItem(id) {
    const deleted = await Bet.findByIdAndDelete(id);
    if (!deleted) throw new Error("Bet not found");
  },
};

export default betService;
