const UserModel = require('../models/userModel');

class UserController {
  // Show the page listing all users
  static async index(req, res) {
    try {
      const users = await UserModel.getAll();
      res.render('users/index', { users, title: 'User List' });
    } catch (error) {
      res.status(500).json({ error: 'An error occurred while fetching data' });
    }
  }

  // show form to create a new user
  static showCreateForm(req, res) {
    res.render('users/create', { title: 'Add New User' });
  }

  // Create a new user
  static async create(req, res) {
    try {
      const { name, email, age } = req.body;
      
      if (!name || !email || !age) {
        return res.status(400).json({ error: 'Please fill in all required fields' });
      }

      const newUser = await UserModel.create({ name, email, age });
      res.redirect('/users');
    } catch (error) {
      res.status(500).json({ error: 'An error occurred while creating the user' });
    }
  }

  // show form to edit a user
  static async showEditForm(req, res) {
    try {
      const user = await UserModel.getById(req.params.id);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.render('users/edit', { user, title: 'Edit User' });
    } catch (error) {
      res.status(500).json({ error: 'An error occurred while fetching the user' });
    }
  }

  // show user details
  static async show(req, res) {
    try {
      const user = await UserModel.getById(req.params.id);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.render('users/show', { user, title: 'User Details' });
    } catch (error) {
      res.status(500).json({ error: 'An error occurred while fetching the user details' });
    }
  }

  // update user
  static async update(req, res) {
    try {
      const { name, email, age } = req.body;
      
      if (!name || !email || !age) {
        return res.status(400).json({ error: 'Please fill in all required fields' });
      }

      const updatedUser = await UserModel.update(req.params.id, { name, email, age });
      
      if (!updatedUser) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.redirect('/users');
    } catch (error) {
      res.status(500).json({ error: 'An error occurred while updating the user' });
    }
  }

  // delete user
  static async delete(req, res) {
    try {
      const success = await UserModel.delete(req.params.id);
      
      if (!success) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.redirect('/users');
    } catch (error) {
      res.status(500).json({ error: 'An error occurred while deleting the user' });
    }
  }

  // API: Get all users (JSON)
  static async apiGetAll(req, res) {
    try {
      const users = await UserModel.getAll();
      res.json({ success: true, data: users });
    } catch (error) {
      res.status(500).json({ success: false, error: 'An error occurred' });
    }
  }

  // API: Get user by ID (JSON)
  static async apiGetById(req, res) {
    try {
      const user = await UserModel.getById(req.params.id);
      
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }

      res.json({ success: true, data: user });
    } catch (error) {
      res.status(500).json({ success: false, error: 'An error occurred' });
    }
  }
}

module.exports = UserController;
