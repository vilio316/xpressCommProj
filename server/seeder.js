const router = require("express").Router()
const User = require("./models/userModel")
const users = require("./users")

router.post('/users', async(req, res) => {
     await User.deleteMany({})
     const userSeeder = await User.insertMany(users);
     res.send(userSeeder)
})

module.exports = router 