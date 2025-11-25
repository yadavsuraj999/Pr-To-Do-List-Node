const express = require("express");
const app = express();
require("ejs");
const PORT = 8000;
app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))


let todos = []


app.listen(PORT, () => {
    console.log(`server is running on: http://localhost:${PORT}`);
})


app.get("/", (req, res) => {
    res.render("todo", {
        todos
    })
})

app.post("/addtask", (req, res) => {
    console.log(req.body);
    todos.push({
        ...req.body,
        id: Date.now()
    })
    return res.redirect("/")
})

app.get("/task-delete", (req, res) => {
    todos = todos.filter((task) => {
        return task.id != req.query.taskId
    })
    return res.redirect("/")
})

app.get("/edit-task", (req, res) => {
    let task = todos.find((task) => {
        return task.id == req.query.taskId
    })
    res.render("editTodo.ejs", {
        task
    })
})

app.post("/edit-task", (req, res) => {
    let editIdx = req.body.id
    let editTask = todos.findIndex((task) => {
        return task.id == editIdx
    })

    todos[editTask] = req.body

    return res.redirect("/")
})

app.use(express.static("public"));
