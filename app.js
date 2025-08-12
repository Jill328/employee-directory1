const express = require ('express')
const employees = require('./db/employees');

const app = express();

//GET / sends the string "Hello employees!".
app.get('/', (_req, res) => res.send('Hello employees!'));

// GET /employees
app.get('/employees', (_req, res) => res.json(employees));

//GET /employees/:id` sends the employee with the given `id`.
app.get('/employees/random', (_req, res) => {const random = employees[Math.floor(Math.random() * employees.length)]; res.json(random); 
  });

 //GET /employees/random` sends a random employee from the array.
 app.get('/employees/:id', (req, res) => {
  const emp = employees.find(e => String(e.id) === req.params.id);
  if (!emp) return res.status(404).json({ message: `Employee with id ${req.params.id} not found` });
  res.json(emp);
 });

module.exports = app;