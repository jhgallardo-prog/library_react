export interface Book {
    id: number;
    title: string;
    author: string;
    genre: string;
    availability: string;
}

export const books: Book[] = [
    {
        id: 1,
        title: "Introduction to Programming",
        author: "Neil Mutia",
        genre: "Textbook",
        availability: "Available"
    },
    {
        id: 2,
        title: "Web Development",
        author: "Jin Abijay",
        genre: "Textbook",
        availability: "Borrowed"
    },
    {
        id: 3,
        title: "World History Encyclopedia",
        author: "Chris Lawrence Bayubay",
        genre: "Reference",
        availability: "Available"
    },
    {
        id: 4,
        title: "The Great Gatsby",
        author: "Christian Pao",
        genre: "Fiction",
        availability: "Available"
    },
    {
        id: 5,
        title: "Clean Code",
        author: "John Rey Paulin",
        genre: "Technical",
        availability: "Borrowed"
    },
    {
        id: 6,
        title: "Computer Networking",
        author: "Anthonie Momo",
        genre: "Textbook",
        availability: "Available"
    },
    {
        id: 7,
        title: "English Dictionary",
        author: "Hazenne Gudes",
        genre: "Reference",
        availability: "Available"
    },
    {
        id: 8,
        title: "Artificial Intelligence: A Modern Approach",
        author: "Henry Torlao Jr.",
        genre: "Technical",
        availability: "Borrowed"
    }
];
