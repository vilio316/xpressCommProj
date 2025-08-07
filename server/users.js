const bcrypt = require('bcryptjs')

const users = [
    {
        name: "James",
        email: "jimmy@hotmail.com",
        password: bcrypt.hashSync('123456', 10),
        isAdmin: false
    }
]

module.exports = users