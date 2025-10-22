const Todo = require("../models/Todo");

// Define route handler

exports.deleteTodo = async(req , res) => {
    try{
        const {id} = req.params;
        await Todo.findByIdAndDelete(id);
        res.json({
            success: true,
            message: "todo deleted successfully",
        })

    }
    catch(err) {
        console.error(err);
        res.status(500).json({
            success: false,
            error: err.message,
            message: "Internal server error",
        });

    }
}