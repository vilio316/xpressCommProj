const express = require("express")
const seeder = require('./seeder')

const app = express()
const dotenv = require('dotenv')
dotenv.config()

const products = require('./products')
const mongoose = require('mongoose')

mongoose.connect(process.env.MONGO_CONNECT_STRING).then(()=> console.log("Connected!"))

app.get('/api', (req, res) => {
    res.json(products)
})

app.use('/api/seed', seeder)



app.get('/products/:id', (req, res) => {
    const product = products.filter((product) => product.id == req.params.id )
    res.json(product[0])
})

//connorpeers875
//

app.listen(8085, ()=> {
    console.log("Listening!")
})