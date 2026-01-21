import express from "express";
import Book from "../models/books.model.js";
import {getAllbooks,GetBookById ,savebook,updatebook,deletebook} from "../controller/book.controller.js"
const router = express.Router();

// CREATE BOOK
router.post("/", savebook)

// GET ALL BOOKS
router.get("/",getAllbooks);

// UPDATE BOOK
router.get("/:id",GetBookById )

router.put("/:id",updatebook)

// DELETE BOOK
router.delete("/:id",deletebook);

export default router;
