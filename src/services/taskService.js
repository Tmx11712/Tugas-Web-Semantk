const crypto = require("crypto");

const tasks = [];

exports.list = () => tasks;

exports.findById = (id) => tasks.find((t) => t.id === id);

exports.create = ({ title, age, no_hp }) => {
  const task = { 
     id: crypto.randomUUID(), 
     title, 
     age: age ? parseInt(age) : null,
     no_hp,
     done: false, 
     createdAt: Date.now() 
  };
  tasks.unshift(task);
  return task;
};

exports.update = (id, data) => {
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) return null;
  tasks[taskIndex] = { ...tasks[taskIndex], ...data };
  return tasks[taskIndex];
};

exports.remove = (id) => {
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) return false;
  tasks.splice(taskIndex, 1);
  return true;
};
