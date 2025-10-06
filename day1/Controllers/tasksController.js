import db from '../Config/db.js'

let index = (req,res)=>{
    db.query("SELECT * FROM `tasks`",(error,result)=>{
        res.json({data:result})
    }) 
}

let show = (req,res)=>{
    let {id} = req.params
    db.query("SELECT * FROM `tasks` where id = ?",[id],(error,result)=>{
        res.json({data:result})
    }) 
}

let store =  (req,res)=>{
    let {title} = req.body
    db.query("INSERT INTO `tasks` (`title`) VALUES (?)",[title],(error,result)=>{
        res.json({msg:"task inserted"})
    }) 
}

let destroy =  (req,res)=>{
    let {id} = req.params
    db.query("DELETE FROM `tasks` WHERE `id` = ?",[id],(error,result)=>{
        res.json({msg:"task delete"})
    }) 
}


let update =  (req,res)=>{
    let {id} = req.params
    let {title} = req.body
    db.query("UPDATE `tasks` SET `title` = ? WHERE `id` = ?",[title,id],(error,result)=>{
        res.json({msg:"task updated"})
    }) 
}

export {index,show,destroy,update,store}