const db = require('../db');

exports.getTasks = async (req, res) => {
  const [tasks] = await db.execute('SELECT * FROM tasks WHERE user_id = ?', [req.user.id]);
  res.json(tasks);
};

exports.createTask = async (req, res) => {
  const { title, priority, due_date } = req.body;
  await db.execute('INSERT INTO tasks (user_id, title, priority, due_date, completed) VALUES (?, ?, ?, ?, false)', [req.user.id, title, priority, due_date]);
  res.status(201).json({ message: 'Task created' });
};

exports.updateTask = async (req, res) => {
  const { title, priority, due_date, completed } = req.body;
  await db.execute('UPDATE tasks SET title = ?, priority = ?, due_date = ?, completed = ? WHERE id = ? AND user_id = ?', [title, priority, due_date, completed, req.params.id, req.user.id]);
  res.json({ message: 'Task updated' });
};

exports.deleteTask = async (req, res) => {
  await db.execute('DELETE FROM tasks WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
  res.json({ message: 'Task deleted' });
};
