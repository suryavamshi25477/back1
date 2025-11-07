var fs = require("fs")


function gettodos(req,res){

    fs.readFile("./info.txt", function (err, data){

if(err){
    res.send("error ra edhi")
}

else{
    res.send(data.toString())
}

    })

}


module.exports=gettodos