var express = require("express")
var app = express()
var todosrouter = require("./todos.routes");

app.use("/todos",todosrouter );

app.listen(3400);