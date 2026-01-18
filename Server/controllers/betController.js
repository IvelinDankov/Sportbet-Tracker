import { Router } from "express";
import betService from "../services/betService.js";

const betController = Router();

betController.get("/all", async (req, res) => {
  try {
    const bets = await betService.getAllBets();
    console.log("Bets found:", bets.length); // DEBUG
    res.json(bets);
  } catch (err) {
    console.log(err.message);
  }
});

betController.post("/new", async (req, res) => {
  try {
    const savedBet = await betService.addBet(req.body);
    res.json(savedBet);
  } catch (err) {
    console.log(err.message);
  }
});

betController.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { outcome, pnl } = req.body;

    const updateBet = await betService.updateBet(id, { outcome, pnl });

    res.json(updateBet);
  } catch (err) {
    console.log(err.message);
    res.status(400).json({ error: err.message });
  }
});

betController.delete("/:id/delete", async (req, res) => {
  const { id } = req.params;

  try {
    await betService.removeItem(id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default betController;
