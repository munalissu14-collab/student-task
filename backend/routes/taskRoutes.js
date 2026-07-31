const express = require("express");
const pool = require("../config/database");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| GET ALL TASKS
|--------------------------------------------------------------------------
*/

router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `
      SELECT
        id,
        title,
        description,
        priority,
        completed,
        DATE_FORMAT(created_at, '%Y-%m-%d') AS createdAt
      FROM tasks
      ORDER BY created_at DESC
      `
    );

    res.status(200).json({
      success: true,
      count: rows.length,
      data: rows,
    });
  } catch (error) {
    console.error("GET TASKS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
});

/*
|--------------------------------------------------------------------------
| GET SINGLE TASK
|--------------------------------------------------------------------------
*/

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [rows] = await pool.execute(
      `
      SELECT
        id,
        title,
        description,
        priority,
        completed,
        DATE_FORMAT(created_at, '%Y-%m-%d') AS createdAt
      FROM tasks
      WHERE id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error("GET TASK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch task",
    });
  }
});

/*
|--------------------------------------------------------------------------
| CREATE TASK
|--------------------------------------------------------------------------
*/

router.post("/", async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }

    const validPriorities = [
      "low",
      "medium",
      "high",
    ];

    const taskPriority =
      validPriorities.includes(priority)
        ? priority
        : "medium";

    const [result] = await pool.execute(
      `
      INSERT INTO tasks
      (title, description, priority, completed)
      VALUES (?, ?, ?, ?)
      `,
      [
        title.trim(),
        description
          ? description.trim()
          : "",
        taskPriority,
        false,
      ]
    );

    const [rows] = await pool.execute(
      `
      SELECT
        id,
        title,
        description,
        priority,
        completed,
        DATE_FORMAT(created_at, '%Y-%m-%d') AS createdAt
      FROM tasks
      WHERE id = ?
      `,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: rows[0],
    });
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
});

/*
|--------------------------------------------------------------------------
| UPDATE TASK
|--------------------------------------------------------------------------
*/

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const {
      title,
      description,
      priority,
      completed,
    } = req.body;

    const [existingTasks] =
      await pool.execute(
        `
        SELECT id
        FROM tasks
        WHERE id = ?
        `,
        [id]
      );

    if (existingTasks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const updates = [];
    const values = [];

    if (title !== undefined) {
      updates.push("title = ?");
      values.push(title.trim());
    }

    if (description !== undefined) {
      updates.push("description = ?");
      values.push(description.trim());
    }

    if (priority !== undefined) {
      const validPriorities = [
        "low",
        "medium",
        "high",
      ];

      if (
        !validPriorities.includes(priority)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid priority",
        });
      }

      updates.push("priority = ?");
      values.push(priority);
    }

    if (completed !== undefined) {
      updates.push("completed = ?");
      values.push(completed ? 1 : 0);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided for update",
      });
    }

    values.push(id);

    await pool.execute(
      `
      UPDATE tasks
      SET ${updates.join(", ")}
      WHERE id = ?
      `,
      values
    );

    const [rows] = await pool.execute(
      `
      SELECT
        id,
        title,
        description,
        priority,
        completed,
        DATE_FORMAT(created_at, '%Y-%m-%d') AS createdAt
      FROM tasks
      WHERE id = ?
      `,
      [id]
    );

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: rows[0],
    });
  } catch (error) {
    console.error("UPDATE TASK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update task",
    });
  }
});

/*
|--------------------------------------------------------------------------
| DELETE TASK
|--------------------------------------------------------------------------
*/

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [rows] = await pool.execute(
      `
      SELECT
        id,
        title,
        description,
        priority,
        completed,
        DATE_FORMAT(created_at, '%Y-%m-%d') AS createdAt
      FROM tasks
      WHERE id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await pool.execute(
      `
      DELETE FROM tasks
      WHERE id = ?
      `,
      [id]
    );

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: rows[0],
    });
  } catch (error) {
    console.error("DELETE TASK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete task",
    });
  }
});

module.exports = router;