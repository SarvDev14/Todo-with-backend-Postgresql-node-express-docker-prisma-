import express from 'express'
import bcrypt, { hash } from 'bcryptjs'

import jwt from 'jsonwebtoken'

import prisma from '../prismaClient.js'

const router = express.Router()
router.post('/register',async (req, res)=>{
    const {username, password} = req.body

    const hashedPassword = bcrypt.hashSync(password, 8)

    try{
        const user = await prisma.user.create({
            data:{
                username, password:hashedPassword
            }
        })

        // after adding user i  want to add a default todo for them
        const defaultTodo = "Hello add your first todo"
        await prisma.todo.create({
            data: {
                task:defaultTodo,
                userId: user.id
            }
        })

        // create a token
        const token = jwt.sign({id:user.id}, process.env.JWT_SECRET, {expiresIn:'24h'})
        res.json({token })
    }catch(err){
        console.log(err.message)
        res.sendStatus(583)
    }

    console.log(hashedPassword)
    // console.log(username, password)
  
})

router.post('/login',async (req, res)=>{
    const {username, password} = req.body

    try{
        const user = await prisma.user.findUnique()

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