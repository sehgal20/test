import { createMatch } from './services/createMatch.js';
import express from 'express';
import { randomUUID } from "node:crypto";
import { calculateScore } from './services/calculateScore.js';
import { validateTeam } from './middleware/validateTeam.js';
import { validateUpdate } from './middleware/validateUpdate.js';
import { undo } from './services/undoBall.js';
import { reset } from './services/resetMatch.js';
import cors from "cors";
import Match from "./models/Match.js";
import { delteMatch } from './services/deletMatch.js';


export const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));


app.use(express.json());

function broadcast(matchId, event, data) {
    const io = app.get("io");
    io.to(matchId).emit(event, data);
}

function logger(req, res, next) {
    console.log(req.method, req.url);
    next();
}

app.use(logger);

function score(id) {
    return Match.findOne({ id }).lean();
}

app.post("/api/create", validateTeam, async (req, res) => {

    const match = await createMatch(req.body.team, randomUUID());
    res.status(201).json({ match });

});

app.get("/api/score/:id", async (req, res) => {
    let sc = await score(req.params.id);
    if (sc) {
        res.status(200).json({
            score: sc
        })
    }
    else {
        res.status(404).json({
            message: "Match not exist"
        })
    }
})


app.get("/api/matches", async (req, res) => {

    const matches = await Match.find().lean();
    return res.status(200).json({ matches });

});

app.post("/api/update/:id", validateUpdate, async (req, res) => {

    const id = req.params.id;
    const currentBall = req.body.update;

    const updatedMatch = await calculateScore(id, currentBall);

    if (!updatedMatch) {
        const exists = await Match.exists({ id });

        if (exists) {
            return res.status(409).json({ message: "over already completed" });
        } else {
            return res.status(404).json({ message: "match does'nt exists" })
        }
    }
    broadcast(id, "score-updated", updatedMatch);
    return res.status(200).json({ score: updatedMatch })

});

app.post("/api/undo/:id", async (req, res) => {
    const id = req.params.id;
    const undoMatch = await undo(id);
    if (undoMatch === 404)
        return res.status(404).json({
            message: "Match not found"
        });

    if (undoMatch === 409)
        return res.status(409).json({
            message: "Over is empty or match has changed"
        });

    broadcast(id, "score-undo", undoMatch);
    res.status(200).json({ score: undoMatch })
});


app.post("/api/reset/:id", async (req, res) => {
    const id = req.params.id;
    const updatedMatch = await reset(id);

    if (!updatedMatch) {
        const exists = await Match.exists({ id });
        if (exists) {
            return res.status(409).json({ message: "Already Empty" });
        } else {
            return res.status(404).json({ message: "match does'nt exists" })
        }
    }
    broadcast(id, "score-reset", updatedMatch);
    return res.status(200).json({ score: updatedMatch })
});

app.delete("/api/matches/:id", async (req, res) => {
    const id = req.params.id;
    const deletedMatch = await delteMatch(id);

    if (!deletedMatch)
        return res.status(404).json({ message: "match does'nt exists" })

    broadcast(id, "score-delete", deletedMatch);
    return res.status(200).json({ score: deletedMatch })

});