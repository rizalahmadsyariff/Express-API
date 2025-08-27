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

const createNewUser = async (req, res) => {
    
    const {body} = req
    if(!body.name || body.email || body.address) {
        return res.status(400).json({
            message: 'Anda mengirimkan data yang salah',
            data: null,
        })
    }
    try {
        await usersModel.createNewUser(body)
        res.status(201).json({
            message: 'CREATE new users success',
            data: req.body
        })
        
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            serveMessage: error,
        })
    }
}

const updateUser = async (req, res) => {
    const {idUser} = req.params
    const {body} = req
    try {
        await usersModel.updataUser(body, idUser)
        res.json({
            message: 'Updata user success',
            data: {
                id: idUser,
                ...body
            }
        })  
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            serveMessage: error,
        })
    }

}

const deletUser = async (req, res) => {
    const {idUser} = req.params
    try {
        await usersModel.deletUser(idUser)
        res.json({
            message: 'Delete user success',
            data: null
           
        })
    } catch (error) {
         res.status(500).json({
            message: 'Server error',
            serveMessage: error,
        })
    }
    
}

module.exports = {
    getAllUsers,createNewUser,updateUser,deletUser
}