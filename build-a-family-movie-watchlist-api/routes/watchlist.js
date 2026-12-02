import express from "express";
import { getWatchlist, addMovie, updateMovie, deleteMovie } from "../utils/db.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";

const router = express.Router();

router.get("/:userId", authenticate, async (req, res) => {
    const userId = Number(req.params.userId);
    const watchlist = await getWatchlist(userId);

    if (!watchlist) {
        return res.status(404).json({ error: "User not found" });
    }
    return res.status(200).json(watchlist);
})

router.post("/:userId/movies", authenticate, authorizeModification, async (req, res) => {
    const userId = Number(req.params.userId);
    const movie = await addMovie(userId, req.body);

    if (!movie) {
        return res.status(404).json({ error: "User not found" });
    }
    return res.status(201).json(movie);
})

router.put("/:userId/movies/:movieId", authenticate, authorizeModification, async (req, res) => {
    const userId = Number(req.params.userId);
    const movieId = Number(req.params.movieId);
    const updatedMovie = await updateMovie(userId, movieId, req.body);

    if (!updatedMovie) {
        return res.status(404).json({ error: "Movie not found" });
    }
    return res.status(200).json(updatedMovie);
})

router.delete("/:userId/movies/:movieId", authenticate, authorizeModification, async (req, res) => {
    const userId = Number(req.params.userId);
    const movieId = Number(req.params.movieId);
    const deletedMovie = await deleteMovie(userId, movieId);

    if (!deletedMovie) {
        return res.status(404).json({ error: "Movie not found" });
    }
    return res.status(200).json(deletedMovie);
})

export default router;