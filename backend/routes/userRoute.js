const router = require('express').Router()
const { createUser, getUsers, deleteUserById, getUserById, updateUserById } = require('../controller/userController')
router.post("/create", createUser)
router.get("/", getUsers)
router.delete("/deleteuser/:id", deleteUserById)
router.get("/get/:id", getUserById)
router.put('/update/:id', updateUserById)

module.exports = router