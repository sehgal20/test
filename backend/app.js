import { createMatch } from './services/createMatch.js';
import express from 'express';
import { randomUUID } from "node:crypto";
import { calculateScore } from './services/calculateScore.js';
import { validateTeam } from './middleware/validateTeam.js';
import { validateUpdate } from './middleware/validateUpdate.js';
import { undo } from './services/undoBall.js';
import { reset } from './services/resetMatch.js';


export const app = express();
app.use(express.json());


function broadcast(matchId, event, data) {
    const io = app.get("io");
    io.to(matchId).emit(event, data);
}


function logger(req, res, next) {
    console.log(req.method, req.url);
    // res.json({ message: "Hello Sahil" });
    next();
}

app.use(logger);

export const matches = [];


function create(name) {
    let match = createMatch(name, randomUUID());
    matches.push(match);
    return match;
}

function score(id) {
    return matches.find(obj => obj.id === id);
}

function update(id, update) {
    let exist = matches.find(obj => obj.id === id);
    if (exist) {
        if (exist.balls < 6) {
            exist = calculateScore(exist, update);
            // exist.balls++;
            // if(req.body.update === 'W')
            //     exist.wickets++;
            // else exist.runs += update;
            return exist;
        } else {
            return 409;
        }
    } else {
        return 404;
    }
}



function deleteMatch(id) {
    const index = matches.findIndex(obj => obj.id === id);

    if (index === -1)
        return 404;

    return matches.splice(index, 1)[0];
}

app.post("/api/create", validateTeam, (req, res) => {

    let match = create(req.body.team);
    res.status(201).json({
        match: match
    })

});

app.get("/api/score/:id", (req, res) => {
    let sc = score(req.params.id);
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

app.get("/api/matches", (req, res) => {
    res.status(200).json({
        matches: matches
    })
})


app.post("/api/update/:id", validateUpdate, (req, res) => {
    let exist = update(req.params.id, req.body.update)

    if (exist == 404)
        return res.status(404).json({ message: "match does'nt exist" });

    if (exist == 409)
        return res.status(409).json({ message: "over already completed" });

    broadcast(req.params.id, "score-updated", exist);

    return res.status(200).json({
        score: exist
    })
});

// app.get("/api/score",(req,res)=>{
//     res.json(startMatch("India"));
// })

// console.log(startMatch("India"));


app.post("/api/undo/:id", (req, res) => {
    let exist = undo(req.params.id, matches)

    if (exist == 404)
        return res.status(404).json({ message: "match does'nt exist" });

    if (exist == 409)
        return res.status(409).json({ message: "over is empty" });

    broadcast(req.params.id, "score-undo", exist);

    return res.status(200).json({
        score: exist
    })
});


app.post("/api/reset/:id", (req, res) => {
    let exist = reset(req.params.id, matches)

    if (exist == 404)
        return res.status(404).json({ message: "match does'nt exist" });

    if (exist == 409)
        return res.status(409).json({ message: "already empty" });

    broadcast(req.params.id, "score-reset", exist);

    return res.status(200).json({
        score: exist
    })
});

app.delete("/api/matches/:id", (req, res) => {
    let exist = deleteMatch(req.params.id)

    if (exist == 404)
        return res.status(404).json({ message: "match does'nt exist" });

    // if (exist == 409)
    //     return res.status(409).json({ message: "already empty" });

    broadcast(req.params.id, "score-delete", exist);

    return res.status(200).json({
        score: exist
    })
});