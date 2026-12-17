import { useEffect, useState } from "react";
import axios from "axios";

import type { Book } from "./types";
import BookTable from "./components/BookTable";

function App() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(()=>{
        const fetchBooks = async()=>{
            try{
                const response = await axios.get("http://localhost:3000/api/books");
                setBooks(response.data.data);
            }catch(error){
                setError("Failed to fetch library books.");
                console.error(error);
            }finally{
                setLoading(false);
            }
        };
        fetchBooks();
    }, []);

    return (
        <>
            <h1>Library Book Catalog</h1>
            <p>Browse the university's collection of books.</p>

            {loading && <p>Loading books...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && books.length === 0 && (
                <p>No books found.</p>
            )}
            {!loading && !error && books.length > 0 && (
                <BookTable books={books} />
            )}
        </>
    );
}

export default App;
