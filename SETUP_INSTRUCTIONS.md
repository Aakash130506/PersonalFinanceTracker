# Setup Instructions

## Your MySQL Details:
- Username: `aakash`
- Password: `Har@2006`
- Database: `expense_tracker`

---

## Setup Steps:

### 1. Fix Node.js (if not working)

Press **Win + X** and select **"Command Prompt (Admin)"** or **"PowerShell (Admin)"**

Then test:
```bash
node -v
```

If it works, you're good. If not, add Node.js to your PATH.

---

### 2. Set Up MySQL Database

Open Command Prompt and run:

```bash
mysql -u aakash -p
```

Enter password: `Har@2006`

Then paste these SQL commands:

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

Type `exit;` to leave MySQL

---

### 3. Install and Run the App

Navigate to your project folder:

```bash
cd "C:\Users\ASUS\OneDrive\ドキュメント\AAKASHAPP"
```

Install packages:

```bash
npm install
```

Start the server:

```bash
npm start
```

---

### 4. Open in Browser

Go to: **http://localhost:3000**

---

## Troubleshooting:

**If `npm` is not recognized:**

1. Find where Node.js is installed (usually `C:\Program Files\nodejs`)
2. Use the full path:
   ```bash
   "C:\Program Files\nodejs\npm.cmd" install
   ```

**If database connection fails:**

1. Make sure MySQL is running
2. Verify credentials in `server.js` (lines 17-18)
3. Test connection with: `mysql -u aakash -p`
