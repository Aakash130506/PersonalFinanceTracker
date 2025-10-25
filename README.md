# Personal Expense Tracker

A web-based application to track and manage personal expenses. Built with Node.js, MySQL, HTML, CSS, and JavaScript.

## Features

- ✅ Add, edit, and delete expenses
- ✅ Categorize expenses (Food, Transport, Shopping, Bills, Entertainment, Health, Other)
- ✅ View statistics by category
- ✅ Total expenses display
- ✅ Responsive design
- ✅ Modern and intuitive UI

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MySQL (v8 or higher)
- npm or yarn

## Installation

### 1. Clone or Download the Project

Extract the project files to a folder on your computer.

### 2. Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

### 3. Set Up MySQL Database

1. Open MySQL Command Line or MySQL Workbench
2. Run the following commands:

```bash
mysql -u root -p
```

3. Then execute the SQL file:

```bash
source database.sql
```

Or copy and paste the contents of `database.sql` into your MySQL interface.

### 4. Configure Database Connection

Edit `server.js` and update the database credentials:

```javascript
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',          // Your MySQL username
  password: '',          // Your MySQL password
  database: 'expense_tracker'
});
```

### 5. Start the Server

Run the following command:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

### 6. Access the Application

Open your web browser and navigate to:

```
http://localhost:3000
```

## Usage

### Adding an Expense

1. Fill in the form with:
   - **Description**: What the expense is for
   - **Amount**: The cost
   - **Category**: Select from the dropdown
   - **Date**: When the expense occurred
2. Click "Add Expense"

### Editing an Expense

1. Click the "Edit" button on any expense
2. Modify the details in the form
3. Click "Update Expense"

### Deleting an Expense

1. Click the "Delete" button on any expense
2. Confirm the deletion

### Viewing Statistics

The application automatically displays:
- Total expenses at the top
- Category-wise statistics
- All expenses in a list

## Project Structure

```
expense-tracker/
├── server.js           # Node.js Express server
├── database.sql        # MySQL database setup
├── package.json        # Project dependencies
├── README.md          # Documentation
└── public/
    ├── index.html     # Main HTML file
    ├── style.css      # Styling
    └── script.js      # Client-side JavaScript
```

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Frontend**: HTML, CSS, JavaScript
- **HTTP Client**: Fetch API

## API Endpoints

- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Add a new expense
- `PUT /api/expenses/:id` - Update an expense
- `DELETE /api/expenses/:id` - Delete an expense
- `GET /api/statistics` - Get category-wise statistics
- `GET /api/total` - Get total expenses

## Troubleshooting

### Database Connection Error

- Ensure MySQL is running
- Check database credentials in `server.js`
- Verify the database exists

### Port Already in Use

If port 3000 is already in use, change it in `server.js`:

```javascript
const PORT = process.env.PORT || 3000; // Change 3000 to another port
```

### CORS Issues

If you encounter CORS errors, the `cors` package is already included and configured.

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## Support

For support, please open an issue in the project repository.

---

**Happy Expense Tracking! 💰**
