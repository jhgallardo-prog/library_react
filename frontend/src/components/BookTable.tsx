import type { Book } from "../types";

interface BookTableProps {
    books: Book[];
}

function BookTable({ books }: BookTableProps) {
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Book Title</th>
                        <th>Author</th>
                        <th>Genre</th>
                        <th>Availability</th>
                    </tr>
                </thead>

                <tbody>
                    {books.map((book) => (
                        <tr key={book.id}>
                            <td>{book.id}</td>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.genre}</td>
                            <td>{book.availability}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default BookTable;
