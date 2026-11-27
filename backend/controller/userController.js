const User = require('../models/userModel')
const createUser = async (req, res) => {
    try {
        const newUser = new User(req.body)
        const savedUser = await newUser.save()
        res.status(201).json({msg:"user created", user: savedUser})
    }catch (err) {
        res.status(400).json({error: err.message})
    }
}

const getUsers = async (req, res) => {
  try {
    const users = await User.find(); // Get all users
    res.status(200).json(users); // Send back the users
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteUserById = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id); // Delete user by ID
    res.status(200).json(deleted); // Return deleted user
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id); // Find user by MongoDB ID
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateUserById = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated); // Return updated user
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = { createUser, getUsers, deleteUserById, getUserById, updateUserById }