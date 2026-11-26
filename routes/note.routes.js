const express = require("express");
const { createNote, getNotes, updateNote, deleteNote } = require("../controllers/note.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(protect);
router.route("/").get(getNotes).post(createNote);
router.route("/:id").put(updateNote).delete(deleteNote);

module.exports = router;
