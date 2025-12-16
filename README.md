# CTNG Dragging Awards

This is a voting-based award website where users vote for the most dragged personalities on CTNG.

## Project Structure

- `/client`: Contains the React frontend application.
- `/server`: Contains the Node.js Express backend API.

## How to Run

### Prerequisites

- Node.js and npm installed.

### 1. Install Dependencies

You need to install dependencies for both the server and the client.

**For the server:**
```bash
cd ctng-dragging-awards/server
npm install
```

**For the client:**
```bash
cd ctng-dragging-awards/client
npm install
```

### 2. Run the Backend Server

The server runs on `http://localhost:3001`.

```bash
cd ctng-dragging-awards/server
npm run dev
```
This will start the server with `nodemon`, which automatically restarts the server on file changes.

### 3. Run the Frontend Application

The client runs on `http://localhost:5173` by default (Vite's default port).

```bash
cd ctng-dragging-awards/client
npm run dev
```

### 4. Access the Application

Open your web browser and go to `http://localhost:5173`.

## How to Use

1.  **Register:** Create a new user account.
2.  **Login:** Log in with your new account.
3.  **Nominate:** Go to the "Nominate" page to add a new person to the list.
4.  **Vote:** On the homepage, click the "Vote" button next to a nominee's name. You can only vote once.
5.  **Profile:** Check your profile page to see your voting status.

**Note:** Since `npm` commands were not available during generation, the `node_modules` directories are not present. You must run `npm install` in both the `client` and `server` directories before you can run the application.
