import express from 'express'
import bcrypt, { hash } from 'bcryptjs'

import jwt from 'jsonwebtoken'
import db from '../db.js' // going back from this file directory to db.js using this ../db shit

const router = express.Router()
router.post('/register', (req, res)=>{
    const {username, password} = req.body

    const hashedPassword = bcrypt.hashSync(password, 8)

    try{
        const insertUser = db.prepare(`INSERT INTO user(username, password) VALUES(?,?)`)
        const result = insertUser.run(username, hashedPassword)

        // after adding user i  want to add a default todo for them
        const defaultTodo = "Hello add your first todo"
        const insertTodo = db.prepare(`INSERT INTO todos (user_id,task) VALUES (?,?)`)
        insertTodo.run(result.lastInsertRowid, defaultTodo)

        // create a token
        const token = jwt.sign({id:result.lastInsertRowid}, process.env.JWT_SECRET, {expiresIn:'24h'})
        res.json({token })
    }catch(err){
        console.log(err.message)
        res.sendStatus(583)
    }

    console.log(hashedPassword)
    // console.log(username, password)
  
})

router.post('/login', (req, res)=>{
    const {username, password} = req.body

    try{
        const getUser = db.prepare('SELECT * FROM user WHERE username = ?')
        const user = getUser.get(username)

        if(!user) {return res.status(404).send({message:"User not found"})}

        const passworIsValid = bcrypt.compareSync(password, user.password)
        if(!passworIsValid) {return res.status(401).send({message:"Invalid password"})}

        
        //then we have successful auth after all thses cases
        console.log(user)
        // so do
        const token = jwt.sign({id:user.id}, process.env.JWT_SECRET, {expiresIn: '24h'})
        res.json({token})

    }catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
})

export default router