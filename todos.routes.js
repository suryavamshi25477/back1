var express = require("express")
var router= express.Router()
var fs= require("fs");
const gettodos = require("./todo.controller");

router.get("/gettodos" , gettodos)



module.exports=router;
