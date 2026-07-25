import express from "express";
import { createSkill, getSkills, getSkillById, updateSkill, deleteSkill } from "../controllers/skillController.js";
import { validate } from "../middlewares/validate.js";
import { skillSchema } from "../validators/skillValidator.js"

const router = express.Router();

router.post("/", validate(skillSchema), createSkill);
router.get("/", getSkills);
router.get("/:id", getSkillById);
router.put("/:id", validate(skillSchema), updateSkill);
router.delete("/:id", deleteSkill);

export default router;