import express from  'express'
import task from './Route/tasksRouter.js'
const app = express()

app.use(express.json())







app.use("/api/v1/tasks",task)

app.listen(3000,()=>{
    console.log("server run 3000")
})

