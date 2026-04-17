const taskService = require("../services/taskService");
const { AppError } = require("../utils/AppError");

exports.list = (req, res, next) => {
  try {
    const tasks = taskService.list();
    res.status(200).json({ data: tasks });
  } catch (err) {
    next(err);
  }
};

exports.detail = (req, res, next) => {
  try {
    const task = taskService.findById(req.params.id);
    if (!task) throw new AppError(404, "Task tidak ditemukan");
    res.status(200).json({ data: task });
  } catch (err) {
    next(err);
  }
};

exports.create = (req, res, next) => {
  try {
    const title = String(req.body.title || "").trim();
    const no_hp = String(req.body.no_hp || "").trim();
    const age = req.body.age;

    if (!title) throw new AppError(400, "title wajib diisi");
    if (!no_hp) throw new AppError(400, "no_hp wajib diisi");
    if (title.length > 120) throw new AppError(400, "title maksimal 120 karakter");

    const task = taskService.create({ title, age, no_hp });
    res.status(201).json({ message: "Task dibuat", data: task });
  } catch (err) {
    next(err);
  }
};

exports.update = (req, res, next) => {
  try {
    const { done } = req.body;
    const task = taskService.update(req.params.id, { done });
    if (!task) throw new AppError(404, "Task tidak ditemukan");
    res.status(200).json({ message: "Task diupdate", data: task });
  } catch (err) {
    next(err);
  }
};

exports.remove = (req, res, next) => {
  try {
    const success = taskService.remove(req.params.id);
    if (!success) throw new AppError(404, "Task tidak ditemukan");
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
