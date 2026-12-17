import express from "express";
import { books } from "../data/books";

const router = express.Router();

router.get("/", (req, res) => {
    try{
        res.status(200).json({
            message: "Books retrieved successfully",
            data: books
        });
    }catch(error){
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/:id", (req, res) =>{
    try{
        const id = Number(req.params.id);

        if(!Number.isInteger(id) || id <= 0){
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const book = books.find(
            (item) => item.id === id
        );

        if(!book){
            return res.status(404).json({
                message: "Book not found"
            });
        }

        return res.status(200).json({
            message: "Book retrieved successfully",
            data: book
        });
    }catch(error){
        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

export default router;