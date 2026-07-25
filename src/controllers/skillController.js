import { asyncHandler } from "../middlewares/asyncHandler.js";
import Skills from "../models/Skills.js";

export const createSkill = asyncHandler(async (req, res) => {
    const { name, description, level } = req.body;
    const skill = await Skills.create({ name, description, level });
    res.status(201).json({ message: "Skill created successfully", success: true, skill });
});

export const getSkills = asyncHandler(async (req, res, next) => {
    const skills = await Skills.find();
    res.status(200).json(skills);
});

export const getSkillById = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const skill = await Skills.findById(id);
    if (!skill) {
        return res.status(404).json({ message: "Skill not found" });
    }
    res.status(200).json({ message: "Skill fetched successfully", success: true, skill });
});
export const updateSkill = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { name, description, level } = req.body;
    const skill = await Skills.findByIdAndUpdate(id, { name, description, level }, { new: true });
    if (!skill) {
        return res.status(404).json({ message: "Skill not found" });
    }
    res.status(200).json({ message: "Skill updated successfully", success: true, skill });

});

export const deleteSkill = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const skill = await Skills.findByIdAndDelete(id);
    if (!skill) {
        return res.status(404).json({ message: "Skill not found" });
    }
    res.status(200).json({ message: "Skill deleted successfully", success: true, skill });
});