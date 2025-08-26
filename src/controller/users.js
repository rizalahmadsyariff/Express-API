const usersModel = require('../models/users')
const getAllUsers = async (req, res) => {
    try {
        const [data] = await usersModel.getAllUsers()
         res.json({
             message: 'GET all users succes',
             data: data
         })   
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            serveMessage: error
        })
    }  
}

const createNewUser = (req, res) => {
    console.log(req.body);
    res.json({
        message: 'CREATE new users success',
        data: req.body
    })
}

const updateUser = (req, res) => {
    const {idUser} = req.params
    console.log('idUser: ',idUser)
    res.json({
        message: 'Updata user success',
        data: req.body
    })  
}

const deletUser = (req, res) => {
    const {idUser} = req.params
    console.log('idUser: ',idUser)
    res.json({
        message: 'Delete user success',
        data: {
            id: idUser,
            name: "Purwoto",
            email: "purwoto@gmail.com",
            address: "air kuning"
        }
    })
}

module.exports = {
    getAllUsers,createNewUser,updateUser,deletUser
}