import { createMatch } from './services/createMatch.js';
import express from 'express';
import { randomUUID } from "node:crypto";


const app = express();
app.use(express.json());
const matches = [];


function create(name) {
    let match = createMatch(name, randomUUID());
    matches.push(match);
    return match;
}

function score(id) {
    if (matches.some(obj => obj.id === id))
        return matches.find(obj => obj.id === id);
    else return false;
}

function update(id) {
    let exist = matches.find(obj => obj.id === id);
    if (exist && exist.ball<6) {
        exist.ball++;
        if(req.body.update === 'W')
            exist.wicket++;
        else exist.runs += req.body.update;
    }
    return exist;
}

app.post("/api/create", (req, res) => {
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
    matches : matches
   })
})


app.post("/api/update/:id", (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0)
        res.status(400).json({
            message: "Empty Request"
        })
    else {
        let exist = update(req.params.id)
        res.status(201).json({
            score : exist
        })
    }
});

// app.get("/api/score",(req,res)=>{
//     res.json(startMatch("India"));
// })

// console.log(startMatch("India"));

app.listen(5000, () => {
    console.log('Server started on 5000')
})

