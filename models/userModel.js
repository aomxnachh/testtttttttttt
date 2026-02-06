const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

// Path to the CSV file
const csvFilePath = path.join(__dirname, '../data/users.csv');

class UserModel {
  // retrieve all users
  static async getAll() {
    return new Promise((resolve, reject) => {
      const users = [];
      fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (row) => {
          users.push({
            id: parseInt(row.id),
            name: row.name,
            email: row.email,
            age: parseInt(row.age)
          });
        })
        .on('end', () => {
          resolve(users);
        })
        .on('error', (error) => {
          reject(error);
        });
    });
  }

  // Find user by ID
  static async getById(id) {
    const users = await this.getAll();
    return users.find(user => user.id === parseInt(id));
  }

  // Create a new user
  static async create(userData) {
    const users = await this.getAll();
    
    // Find next ID
    const nextId = users.length > 0 
      ? Math.max(...users.map(u => u.id)) + 1 
      : 1;
    
    const newUser = {
      id: nextId,
      name: userData.name,
      email: userData.email,
      age: parseInt(userData.age)
    };

    users.push(newUser);
    await this.saveAll(users);
    return newUser;
  }

  // Update user
  static async update(id, userData) {
    const users = await this.getAll();
    const index = users.findIndex(user => user.id === parseInt(id));
    
    if (index === -1) {
      return null;
    }

    users[index] = {
      id: parseInt(id),
      name: userData.name,
      email: userData.email,
      age: parseInt(userData.age)
    };

    await this.saveAll(users);
    return users[index];
  }

  // Delete user
  static async delete(id) {
    const users = await this.getAll();
    const filteredUsers = users.filter(user => user.id !== parseInt(id));
    
    if (users.length === filteredUsers.length) {
      return false; // User to delete not found
    }

    await this.saveAll(filteredUsers);
    return true;
  }

  // Save all users to CSV
  static async saveAll(users) {
    return new Promise((resolve, reject) => {
      // Create header
      let csvContent = 'id,name,email,age\n';
      
      // Add each row
      users.forEach(user => {
        csvContent += `${user.id},${user.name},${user.email},${user.age}\n`;
      });

      fs.writeFile(csvFilePath, csvContent, 'utf8', (error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }
}

module.exports = UserModel;
