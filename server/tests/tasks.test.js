const request = require('supertest');
const app = require('../index');
const db = require('../utils/db');

// Mock the database helper module to avoid touching actual files on disk
jest.mock('../utils/db');

describe('Task Manager API Endpoints', () => {
  let mockTasks = [];

  beforeEach(() => {
    // Reset our mock tasks database list before each test run
    mockTasks = [
      {
        id: 'task-1',
        title: 'Learn React',
        description: 'Read documentation',
        status: 'pending',
        priority: 'medium',
        created_at: '2026-06-01T10:00:00.000Z'
      },
      {
        id: 'task-2',
        title: 'Submit Assignment',
        description: 'Prepare repository',
        status: 'done',
        priority: 'high',
        created_at: '2026-06-02T12:00:00.000Z'
      }
    ];

    // Mock readTasks helper
    db.readTasks.mockImplementation(async () => mockTasks);
    
    // Mock writeTasks helper
    db.writeTasks.mockImplementation(async (updatedTasks) => {
      mockTasks = updatedTasks;
      return true;
    });
  });

  // 1. Test GET /tasks
  describe('GET /tasks', () => {
    it('should return all tasks with status 200 (sorted by created_at desc by default)', async () => {
      const res = await request(app).get('/tasks');
      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
      expect(res.body[0].title).toBe('Submit Assignment');
    });

    it('should filter tasks by status (e.g. pending)', async () => {
      const res = await request(app).get('/tasks?status=pending');
      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(1);
      expect(res.body[0].id).toBe('task-1');
    });
  });

  // 2. Test GET /tasks/:id
  describe('GET /tasks/:id', () => {
    it('should return task details if task ID exists', async () => {
      const res = await request(app).get('/tasks/task-1');
      expect(res.status).toBe(200);
      expect(res.body.title).toBe('Learn React');
      expect(res.body.status).toBe('pending');
      expect(res.body.priority).toBe('medium');
    });

    it('should return 404 if task ID does not exist', async () => {
      const res = await request(app).get('/tasks/invalid-id');
      expect(res.status).toBe(404);
      expect(res.body.message).toContain('not found');
    });
  });

  // 3. Test POST /tasks
  describe('POST /tasks', () => {
    it('should create a task and return 201 with new task payload and default priority', async () => {
      const res = await request(app)
        .post('/tasks')
        .send({ title: 'New Task', description: 'Task description' });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.title).toBe('New Task');
      expect(res.body.status).toBe('pending');
      expect(res.body.priority).toBe('medium'); // default priority
      expect(res.body).toHaveProperty('created_at');
      expect(mockTasks).toHaveLength(3);
    });

    it('should create a task with explicit priority', async () => {
      const res = await request(app)
        .post('/tasks')
        .send({ title: 'New High Task', priority: 'high' });

      expect(res.status).toBe(201);
      expect(res.body.priority).toBe('high');
    });

    it('should return 400 if priority value is invalid', async () => {
      const res = await request(app)
        .post('/tasks')
        .send({ title: 'Invalid Priority Task', priority: 'super-high' });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('Priority must be high, medium, or low');
    });

    it('should return 400 if title is empty or missing', async () => {
      const res = await request(app)
        .post('/tasks')
        .send({ description: 'No title' });

      expect(res.status).toBe(400);
      expect(res.body.message).toBe('Title is required');
    });
  });

  // 4. Test PUT /tasks/:id
  describe('PUT /tasks/:id', () => {
    it('should update task details and return 200', async () => {
      const res = await request(app)
        .put('/tasks/task-1')
        .send({ title: 'React Mastery', status: 'done', priority: 'low' });

      expect(res.status).toBe(200);
      expect(res.body.title).toBe('React Mastery');
      expect(res.body.status).toBe('done');
      expect(res.body.priority).toBe('low');
      expect(mockTasks.find(t => t.id === 'task-1').title).toBe('React Mastery');
    });

    it('should return 400 if updated status is invalid', async () => {
      const res = await request(app)
        .put('/tasks/task-1')
        .send({ status: 'completed' });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('Status must be either pending or done');
    });

    it('should return 400 if updated priority is invalid', async () => {
      const res = await request(app)
        .put('/tasks/task-1')
        .send({ priority: 'very-low' });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('Priority must be either high, medium, or low');
    });

    it('should return 404 if task ID to update does not exist', async () => {
      const res = await request(app)
        .put('/tasks/invalid-id')
        .send({ title: 'No task' });

      expect(res.status).toBe(404);
    });
  });

  // 5. Test DELETE /tasks/:id
  describe('DELETE /tasks/:id', () => {
    it('should delete task and return 200', async () => {
      const res = await request(app).delete('/tasks/task-1');
      expect(res.status).toBe(200);
      expect(res.body.message).toContain('deleted successfully');
      expect(mockTasks).toHaveLength(1);
    });

    it('should return 404 if task ID to delete is not found', async () => {
      const res = await request(app).delete('/tasks/invalid-id');
      expect(res.status).toBe(404);
    });
  });
});
