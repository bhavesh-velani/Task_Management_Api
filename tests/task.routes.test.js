import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import app from '../src/app.js';

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  const collections = mongoose.connection.collections;

  await Promise.all(
    Object.values(collections).map((collection) => collection.deleteMany({}))
  );
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('Task routes', () => {
  it('creates a task', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: 'Prepare interview assignment', description: 'Build a clean REST API' });

    expect(response.statusCode).toBe(201);
    expect(response.body.data.title).toBe('Prepare interview assignment');
    expect(response.body.data.completed).toBe(false);
  });

  it('rejects an empty title', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: '   ', description: 'Invalid task' });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe('Title is required and cannot be empty');
  });

  it('prevents completing an already completed task', async () => {
    const createResponse = await request(app)
      .post('/api/tasks')
      .send({ title: 'Submit assignment' });

    const taskId = createResponse.body.data._id;

    await request(app).patch(`/api/tasks/${taskId}/complete`);
    const secondCompleteResponse = await request(app).patch(`/api/tasks/${taskId}/complete`);

    expect(secondCompleteResponse.statusCode).toBe(400);
    expect(secondCompleteResponse.body.message).toBe('Task is already completed');
  });

  it('returns 404 for a missing task', async () => {
    const id = new mongoose.Types.ObjectId().toString();
    const response = await request(app).get(`/api/tasks/${id}`);

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe('Task not found');
  });
});
