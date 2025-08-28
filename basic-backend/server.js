const express = require('express')
const app = express()
const PORT = 8383
console.log("hey")

app.get('/', (req, res) => {
    
    res.send(`
        <body style="background:pink;color:blue;">
            <h1>DATA:</h1>
            <p>
            ${JSON.stringify(data)}
            </p>

            <a href="/dashboard">Dashboard</a>
        </body>
        `)
})

app.get('/dashboard', (req, res) => {
    res.send(`
        
        <body>
        <h1>Welcome to dashboard</h1>
        <a href="/">HOME</a>
        </body>
        `)
})


// api endpoints (non visual)

let data = ['Sarvesh']
app.get('/app/data', (req, res) => {
    console.log("this one for data")
    res.send(data)
})

app.use(express.json())

app.post('/app/data', (req, res) =>{
    const newEntry = req.body
    console.log(newEntry)

    data.push(newEntry.name)
    res.sendStatus(201)
    
})

app.delete('/app/data', (req,res) => {
    data.pop()
    console.log('Deleting an elemnt off from the end of the array')
    res.sendStatus(203)
})




app.listen(PORT, () =>{console.log(`Server started on the port ${PORT}`)}) // llisten to incoming requests