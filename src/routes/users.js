const express = require('express')
const router = express.Router()
const UserController = require('../controller/users')
const app = express()


//create post
router.post('/', UserController.createNewUser)

//read
router.get('/', UserController.getAllUsers)

//update
router.patch('/:idUser', UserController.updateUser)

//delete
router.delete('/:idUser', UserController.deletUser)



module.exports = router