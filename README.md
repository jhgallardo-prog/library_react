# Library Book Catalog

This project is a simple library catalog built with React and Express.
The React website shows a table of books. The Express server provides the book information through an API.

## Technology Used

- React
- TypeScript
- Vite
- Axios
- Express
- Node.js

## Requirements

Make sure Node.js and npm are installed on your computer.

You can check them by running:

```bash
node -v
npm -v
```

## Start the Backend

Open a terminal and enter:

```bash
mkdir backend
cd backend
npm init -y
npm install express cors
npm install -D typescript@5.8 tsx @types/express @types/cors @types/node@22
npm run dev
```

The backend is available at <http://localhost:3000>.

Keep the terminal open while using the project.

## Start the Frontend

Open another terminal and enter:

```bash
npm create vite@latest frontend -- --template react-ts
```

Then open the address displayed by Vite in your browser. It is usually <http://localhost:5173>.

## API Information

| Request | Address | Description |
| --- | --- | --- |
| GET | `/` | Check that the API is running |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get one book |

You can open <http://localhost:3000/api/books> to view all books.

## How It Works

When the website loads, it sends a request to the Express API. The API returns the book data, and React displays the data in a table.

## Project Structure

```text
backend/  - Express API and book data
frontend/ - React website
```

## Notes

- The book data is saved in the backend code.
- There is no database.
- The data resets when the backend restarts.
- The backend must run for the frontend to show the books.