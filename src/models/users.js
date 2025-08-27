const dbpool = require('../config/database')

const getAllUsers = () => {

    const SQLQuery = "SELECT * FROM users"
    
    return dbpool.execute(SQLQuery)
}

const createNewUser = (body) => {
    const SQLQuery = `INSERT INTO users (name,email,address) 
                      VALUES ('${body.name}','${body.email}','${body.address}')`
    return dbpool.execute(SQLQuery)
}

const updataUser = (body, idUser) => {
    const SQLQuery = `UPDATE users SET name='${body.name}', email='${body.email}', address='${body.address}' WHERE id=${idUser}`

    return dbpool.execute(SQLQuery)
}

const deletUser = (idUser) => {
    const SQLQuery = `DELETE FROM users WHERE id=${idUser}`

    return dbpool.execute(SQLQuery)
}

module.exports = {
    getAllUsers,createNewUser,updataUser,deletUser
}