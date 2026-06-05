import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/tasks';

// 1. Async Thunks to call the backend APIs

// Fetch Tasks (supports optional filter parameter)
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (statusFilter, { rejectWithValue }) => {
    try {
      let url = API_URL;
      // If filter is 'pending' or 'done', append it as a query param
      if (statusFilter && statusFilter !== 'all') {
        url = `${API_URL}?status=${statusFilter}`;
      }
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch tasks'
      );
    }
  }
);

// Add a new task
export const addTask = createAsyncThunk(
  'tasks/addTask',
  async (taskData, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, taskData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to add task'
      );
    }
  }
);

// Update a task's status
export const updateTaskStatus = createAsyncThunk(
  'tasks/updateTaskStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      // Changed to PUT to match backend endpoints
      const response = await axios.put(`${API_URL}/${id}`, { status });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update task status'
      );
    }
  }
);

// Delete a task
export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      return id; // Return the deleted task's ID so we can remove it from state
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete task'
      );
    }
  }
);

// 2. Initial State
const initialState = {
  tasks: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  filter: 'all' // 'all' | 'pending' | 'done'
};

// 3. Slice Configuration
const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks cases
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      
      // Add Task cases
      .addCase(addTask.fulfilled, (state, action) => {
        // Add the newly created task at the beginning of the list
        state.tasks.unshift(action.payload);
      })
      
      // Update Task Status cases
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          // Update the task status in state
          state.tasks[index] = action.payload;
          
          // If we are filtering, and the status changes, remove it from current list
          if (state.filter !== 'all' && state.filter !== action.payload.status) {
            state.tasks.splice(index, 1);
          }
        }
      })
      
      // Delete Task cases
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(task => task.id !== action.payload);
      });
  }
});

export const { setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
