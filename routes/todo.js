const express = require("express");
const router = express.Router();

// Import controller
const { createTodo } = require("../controller/createTodo");

// POST /api/v1/todos → create a new todo
router.post("/todos", createTodo);

module.exports = router;
