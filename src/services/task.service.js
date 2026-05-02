import mongoose from 'mongoose';
import Task from '../models/task.model.js';
import ApiError from '../utils/ApiError.js';

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const validateTaskId = (id) => {
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid task id');
  }
};

const normalizeCreatePayload = (payload) => {
  const title = typeof payload.title === 'string' ? payload.title.trim() : '';

  if (!title) {
    throw new ApiError(400, 'Title is required and cannot be empty');
  }

  return {
    title,
    description: typeof payload.description === 'string' ? payload.description.trim() : '',
    dueDate: payload.dueDate,
    category: typeof payload.category === 'string' ? payload.category.trim() : payload.category
  };
};

const buildUpdatePayload = (payload) => {
  const allowedFields = ['title', 'description', 'dueDate', 'category'];
  const updateData = {};

  allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(payload, field)) {
      updateData[field] = payload[field];
    }
  });

  if (Object.prototype.hasOwnProperty.call(updateData, 'title')) {
    if (typeof updateData.title !== 'string' || updateData.title.trim().length === 0) {
      throw new ApiError(400, 'Title cannot be empty');
    }
    updateData.title = updateData.title.trim();
  }

  if (Object.prototype.hasOwnProperty.call(updateData, 'description')) {
    updateData.description =
      typeof updateData.description === 'string' ? updateData.description.trim() : updateData.description;
  }

  if (Object.prototype.hasOwnProperty.call(updateData, 'category')) {
    updateData.category = typeof updateData.category === 'string' ? updateData.category.trim() : updateData.category;
  }

  if (Object.keys(updateData).length === 0) {
    throw new ApiError(400, 'At least one valid field is required for update');
  }

  return updateData;
};

export const createTask = async (payload) => {
  const taskData = normalizeCreatePayload(payload);
  return Task.create(taskData);
};

export const getAllTasks = async () => {
  return Task.find().sort({ createdAt: -1 });
};

export const getTaskById = async (id) => {
  validateTaskId(id);

  const task = await Task.findById(id);
  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  return task;
};

export const updateTask = async (id, payload) => {
  validateTaskId(id);
  const updateData = buildUpdatePayload(payload);

  const task = await Task.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true
  });

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  return task;
};

export const completeTask = async (id) => {
  const task = await getTaskById(id);

  if (task.completed) {
    throw new ApiError(400, 'Task is already completed');
  }

  task.completed = true;
  return task.save();
};

export const deleteTask = async (id) => {
  validateTaskId(id);

  const task = await Task.findByIdAndDelete(id);
  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  return task;
};
