const router = require("express").Router();
const Card = require("../models/Card");
const auth = require("../middleware/auth");

router.use(auth);

// GET all cards
router.get("/", async (req, res) => {
  const cards = await Card.find({ userId: req.user.id });
  res.json(cards);
});

// CREATE a card
router.post("/", async (req, res) => {
  if ((await Card.countDocuments({ userId: req.user.id })) >= 10)
    return res.status(400).json({ error: "Max 10 cards" });
  const card = await new Card({
    userId: req.user.id,
    title: req.body.title,
  }).save();
  res.json(card);
});

// UPDATE card settings
router.patch("/:id", async (req, res) => {
  const updates = req.body;
  const card = await Card.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    updates,
    { new: true }
  );
  res.json(card);
});

// DELETE a card
router.delete("/:id", async (req, res) => {
  await Card.deleteOne({ _id: req.params.id, userId: req.user.id });
  res.json({ success: true });
});

module.exports = router;
