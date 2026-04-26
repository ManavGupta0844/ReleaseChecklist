import { Release } from "../models/Release.js";

export const getAll = async (req, res) => {
  const releases = await Release.findAll({ order: [["createdAt", "DESC"]] });
  res.json(releases);
};

export const createRelease = async (req, res) => {
  const { name, date, additionalInfo } = req.body;

  const release = await Release.create({
    name,
    date,
    additionalInfo,
    steps: [false, false, false, false, false, false, false],
  });

  res.json(release);
};

export const updateSteps = async (req, res) => {
  const { id } = req.params;
  const { steps } = req.body;

  const release = await Release.findByPk(id);
  release.steps = steps;
  await release.save();

  res.json(release);
};

export const updateInfo = async (req, res) => {
  const { id } = req.params;
  const { additionalInfo } = req.body;

  const release = await Release.findByPk(id);
  release.additionalInfo = additionalInfo;
  await release.save();

  res.json(release);
};

export const deleteRelease = async (req, res) => {
  const { id } = req.params;
  await Release.destroy({ where: { id } });
  res.json({ message: "Deleted" });
};