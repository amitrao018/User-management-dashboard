User Management Dashboard

A React + Vite web application to manage users, allowing you to view, add, edit, and delete user details with search and pagination.

Features

View users: First Name, Last Name, Email, Department

Add new users via a modal form

Edit existing users in a modal form

Delete users with confirmation

Search users by name, email, or department

Pagination with options for 10, 25, 50, or 100 users per page

Responsive design for desktop and mobile

Displays "No such entries exist" when no users match the search

Tech Stack

Frontend: React + Vite, JavaScript, HTML, CSS

API: JSONPlaceholder

State Management: React useState and useEffect hooks

HTTP Requests: Fetch API

Project Structure
src/
│
├─ components/
│   ├─ UserTable.jsx      # Table displaying users
│   ├─ UserForm.jsx       # Add/Edit user modal form
│   ├─ SearchBar.jsx      # Search input
│   └─ Pagination.jsx     # Pagination component
│
├─ pages/
│   └─ Dashboard.jsx      # Main dashboard page
│
├─ index.css              # Global styles
└─ main.jsx               # Vite entry point

Setup Instructions (Vite)

Clone the repository

git clone <your-repo-url>
cd <repo-folder>



Install dependencies
npm install
Run the development server
npm run dev
Open your browser at the URL shown in the terminal (usually http://localhost:5173)

Build for production (optional):

npm run build

Usage

Click "Add User" to open the modal and add a new user.

Click "Edit" on any row to modify user details.

Click "Delete" to remove a user (confirmation required).

Use the search bar to filter users by first name, last name, email, or department.

Change users per page using the pagination dropdown.

Notes & Assumptions

JSONPlaceholder API does not persist changes; all operations are simulated client-side.

User IDs are reindexed automatically after deletion.

Names are stored as firstName and lastName to prevent display issues.

Challenges Faced

Correctly handling multi-word names without overlapping fields.

Updating user IDs dynamically after deletion.

Implementing a reusable Add/Edit modal form.

Combining search and pagination functionality seamlessly.

Future Improvements

Connect to a real backend for persistent storage.

Add sorting by table columns.

Inline editing in the table.

Add profile pictures for users.

Smooth animations for modal open/close.
