const express = require('express');
const taskController = require('../controllers/taskController');

const router = express.Router();

router.route('/')
  .post(taskController.createTask)
  .get(taskController.getTasks);

router.route('/:id')
  .get(taskController.getTask)
  .put(taskController.updateTask(true))
  .patch(taskController.updateTask(false))
  .delete(taskController.deleteTask);

module.exports = router;
