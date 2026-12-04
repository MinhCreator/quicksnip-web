const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");
const { authenticate } = require("../middleware/auth");
const { validate } = require("../middleware/validate");
const {
  createUserSchema,
  updateUserSchema,
} = require("../validators/userValidator");

router.get("/", authenticate, controller.getAll);
router.get("/:id", authenticate, controller.getById);
router.post("/", validate(createUserSchema), controller.create);
router.put("/:id", authenticate, validate(updateUserSchema), controller.update);
router.delete("/:id", authenticate, controller.remove);

module.exports = router;
