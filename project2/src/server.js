import express from 'express'
import path, {dirname} from 'path'
import { fileURLToPath } from 'url'
import authRoutes from './routes/authRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'
const app = express()

const PORT = process.env.PORT || 5000

console.log("Hello")

// getting filepath from the URL of the curernt module

const __filename = fileURLToPath(import.meta.url)
//get the directory name from the file path
const __dirname= dirname(__filename)


//MIDDLEWARE HERE
app.use(express.json())
// serves the html file from th public directory 
// thsi endpoint is for serving up the html file form the public directory
// tells express to serve all files from the public folder as static asssets/files, anay request for the css files will be resolved to the public directory
app.use(express.static(path.join(__dirname, '../public'))) // middleware



app.get('/', (req,res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})


// authRoutes
app.use('/auth',authRoutes)

// todoroutes
app.use('/todos',authMiddleware, todoRoutes)

app.listen(PORT, ()=>{
    console.log(`Server has started on port: ${PORT}`)
})