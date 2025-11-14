import express from "express";
import { registerUser, loginUser } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";  // correct path


const router = express.Router();

// Public routes
router.post("/signup", registerUser);
router.post("/login", loginUser);

// Protected route
router.get("/me", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

export default router;   // ✅ Make sure this line exists
