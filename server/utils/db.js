const fs = require('fs').promises;
const path = require('path');

const filePath = path.join(__dirname, '../data/tasks.json');

// Helper to ensure data directory and tasks.json file exist
async function initDB() {
  try {
    const dir = path.dirname(filePath);
    await fs.mkdir(dir, { recursive: true });
    
    try {
      await fs.access(filePath);
    } catch {
      // Create empty JSON array if file does not exist
      await fs.writeFile(filePath, JSON.stringify([], null, 2), 'utf-8');
    }
  } catch (error) {
    console.error('Failed to initialize local JSON database:', error);
  }
}

// Read all tasks from the local JSON file
async function readTasks() {
  try {
    await initDB();
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading tasks:', error);
    return [];
  }
}

// Write the full tasks list back to the JSON file
async function writeTasks(tasks) {
  try {
    await initDB();
    await fs.writeFile(filePath, JSON.stringify(tasks, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Error writing tasks:', error);
    return false;
  }
}

module.exports = {
  readTasks,
  writeTasks
};
