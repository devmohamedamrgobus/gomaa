import express from  'express'
import {index,show,destroy,update,store} from '../Controllers/tasksController.js'
const task = express.Router()


task.get("/",index)
task.get("/:id",show)
task.post("/",store)
task.put("/:id",update)
task.delete("/:id",destroy)



export default task