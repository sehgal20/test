import { createMatch } from './services/createMatch.js';
import express from 'express';
import { randomUUID } from "node:crypto";
import { calculateScore } from './services/calculateScore.js';
import { validateTeam } from './middleware/validateTeam.js';
import { validateUpdate } from './middleware/validateUpdate.js';


export const app = express();
app.use(express.json());

function logger(req, res, next) {
    console.log(req.method, req.url);
    res.json({ message: "Hello Sahil" });
    next(); 

}

app.use(logger);

const matches = [];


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
    if (exist && exist.balls < 6) {
        exist = calculateScore(exist, update);
        // exist.balls++;
        // if(req.body.update === 'W')
        //     exist.wickets++;
        // else exist.runs += update;
    }
    return exist;
}

app.post("/api/create", validateTeam, (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0)
        res.status(400).json({
            message: "Empty Request"
        })
    else {
        let match = create(req.body.team);
        res.status(201).json({
            match: match
        })
    }
});

app.get("/api/score/:id", (req, res) => {
    let sc = score(req.params.id);
    if (sc)
        res.status(201).json({
            score: sc
        })
    else {
        res.status(400).json({
            message: "Match not exist"
        })
    }
})

app.get("/api/matches", (req, res) => {
    res.status(201).json({
        matches: matches
    })
})


app.post("/api/update/:id", validateUpdate, (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0)
        res.status(400).json({
            message: "Empty Request"
        })
    else {
        let exist = update(req.params.id, req.body.update)
        res.status(201).json({
            score: exist
        })
    }
});

// app.get("/api/score",(req,res)=>{
//     res.json(startMatch("India"));
// })

// console.log(startMatch("India"));