const Todo = require("../models/Todo");

// Define route handler
exports.createTodo = async (req, res) => {
    try {
        // Extract title and description from request body
        const { title, description } = req.body;

        // Create a new todo object and insert into DB
        const todo = await Todo.create({ title, description });

        // Send success response
        res.status(201).json({
            success: true,
            data: todo,
            message: 'Entry created successfully'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            data: null,
            message: 'Internal server error: ' + err.message
        });
    }
};
