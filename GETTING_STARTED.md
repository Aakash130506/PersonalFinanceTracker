# Getting Started Guide

This guide will walk you through setting up and running the Personal Expense Tracker application from scratch.

## Prerequisites Check

Before you begin, make sure you have the following installed:

- ✅ **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- ✅ **MySQL** (v8 or higher) - [Download here](https://dev.mysql.com/downloads/)
- ✅ **A text editor** (VS Code, Sublime Text, etc.)
- ✅ **Terminal/Command Prompt**

### Verify Installations

Open your terminal and run:

```bash
node --version
npm --version
mysql --version
```

If these commands show version numbers, you're good to go!

---

## Step-by-Step Setup

### Step 1: Open the Project

1. Open the project folder in your file explorer
2. Note the location (e.g., `C:\Users\YourName\AAKASHAPP`)
3. Open this folder in your text editor (VS Code recommended)

### Step 2: Open Terminal

- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac/Linux**: Press `Cmd + Space` (Mac) or `Ctrl + Alt + T` (Linux)

Navigate to your project folder:

```bash
cd "C:\Users\YourName\AAKASHAPP"
```

### Step 3: Install Dependencies

Run this command to install all required packages:

```bash
npm install
```

**Expected output:**
```
added 250 packages in 45s
```

This may take 1-2 minutes. Don't worry if you see warnings!

---

## Database Setup

### Step 4: Start MySQL

1. **On Windows**: Look for "MySQL" in the Start menu and start "MySQL Command Line Client"
2. **On Mac/Linux**: Open Terminal and run `mysql -u root -p`

### Step 5: Create Database

Once in MySQL, run these commands one by one:

```sql
CREATE DATABASE IF NOT EXISTS expense_tracker;
USE expense_tracker;

CREATE TABLE IF NOT EXISTS expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Or simply copy and paste the entire contents of `database.sql` into your MySQL console.

**Type `exit;` to leave MySQL**

### Step 6: Configure Database Connection

1. Open `server.js` in your text editor
2. Find line 18 where it says:
```javascript
password: '', // Change this to your MySQL password
```
3. Add your MySQL password inside the quotes:
```javascript
password: 'yourpassword', // Your MySQL password here
```
4. Save the file (`Ctrl + S`)

---

## Running the Application

### Step 7: Start the Server

In your terminal (make sure you're in the project folder), run:

```bash
npm start
```

**Expected output:**
```
Connected to MySQL database
Server running on http://localhost:3000
```

🎉 **Your server is now running!**

### Step 8: Open in Browser

Open your web browser and go to:

```
http://localhost:3000
```

You should see the Expense Tracker application!

---

## Testing the Application

### Add Your First Expense

1. **Description**: Type "Test Expense"
2. **Amount**: Enter `25.50`
3. **Category**: Select "Food"
4. **Date**: Select today's date
5. Click **"Add Expense"**

You should see the expense appear in the list below!

### Try Editing

1. Click the **"Edit"** button on the expense
2. Change the amount to `30.00`
3. Click **"Update Expense"**

### Try Deleting

1. Click the **"Delete"** button
2. Confirm the deletion
3. The expense should disappear!

---

## Troubleshooting

### ❌ "Cannot connect to database"

**Solution:**
1. Make sure MySQL is running
2. Check your password in `server.js`
3. Verify the database exists with: `mysql -u root -p` then `SHOW DATABASES;`

### ❌ "Port 3000 already in use"

**Solution:**
1. Find what's using port 3000
2. Change the port in `server.js` (line 7) to `3001`
3. Access the app at `http://localhost:3001`

### ❌ "npm install" fails

**Solution:**
1. Make sure you have internet connection
2. Try: `npm cache clean --force`
3. Delete `node_modules` folder and run `npm install` again

### ❌ "Database connection failed"

**Solution:**
1. Open MySQL command line
2. Run: `SELECT User, Host FROM mysql.user WHERE User='root';`
3. If nothing appears, create the user:
```sql
CREATE USER 'root'@'localhost' IDENTIFIED BY 'yourpassword';
GRANT ALL PRIVILEGES ON *.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

---

## Development Mode (Optional)

For auto-restart on file changes:

```bash
npm run dev
```

Now when you edit files, the server will restart automatically!

---

## Next Steps

- ✅ Add more categories if needed
- ✅ Customize the colors in `style.css`
- ✅ Add more features (search, filters, etc.)
- ✅ Export data to CSV

---

## Need Help?

If you encounter any issues:

1. Check the error message in the terminal
2. Look at the browser console (F12 → Console tab)
3. Make sure all prerequisites are installed
4. Try restarting MySQL service

---

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm start` | Start the server |
| `npm run dev` | Start with auto-reload |
| `mysql -u root -p` | Open MySQL console |

---

**Happy coding! 🚀**
