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

app.post("/edit-task", (req, res)=>{
    
})


app.use(express.static("public"));