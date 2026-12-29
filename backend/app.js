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
    // res.json({ message: "Hello Sahil" });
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

function undo(id) {
    let exist = matches.find(obj => obj.id === id);
    if (exist) {
        if (exist.balls > 0) {
            const current = exist.over.pop();
            exist.balls--;

            if (current === "W")
                exist.wickets--;
            else exist.runs -= current;

            return exist;
        } else {
            return 409;
        }
    } else {
        return 404;
    }
}

function reset(id) {
    let exist = matches.find(obj => obj.id === id);
    if (exist) {
        if (exist.balls > 0) {
            exist.over.length = 0;
            exist.balls = 0;
            exist.wickets = 0;
            exist.runs = 0;
            return exist;
        } else {
            return 409;
        }
    } else {
        return 404;
    }
}

function deleteMatch(id) {


    let index = -1;
    let exist;

    for (const [i, obj] of matches.entries()) {
        if (obj.id === id) {
            index = i;
            exist = obj;
            break;
        }
    }


    if (exist) {
        // if (exist.balls > 0) {
        matches.splice(index,1);
        // } else {
        // return 409;
        // }
    }
    else {
        return 404;
    }
}

app.post("/api/create", validateTeam, (req, res) => {

    let match = create(req.body.team);
    res.status(201).json({
        match: match
    })

});

app.get("/api/score/:id", (req, res) => {
    let sc = score(req.params.id);
    if (sc)
        res.status(200).json({
            score: sc
        })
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

    return res.status(200).json({
        score: exist
    })
});

// app.get("/api/score",(req,res)=>{
//     res.json(startMatch("India"));
// })

// console.log(startMatch("India"));


app.post("/api/undo/:id", (req, res) => {
    let exist = deleteMatch(req.params.id)

    if (exist == 404)
        return res.status(404).json({ message: "match does'nt exist" });

    // if (exist == 409)
    //     return res.status(409).json({ message: "over is empty" });

    return res.status(200).json({
        score: exist
    })
});


app.get("/api/reset/:id", (req, res) => {
    let exist = reset(req.params.id)

    if (exist == 404)
        return res.status(404).json({ message: "match does'nt exist" });

    if (exist == 409)
        return res.status(409).json({ message: "already empty" });

    return res.status(200).json({
        score: exist
    })
});

app.delete("/api/match/:id", (req, res) => {
    let exist = reset(req.params.id)

    if (exist == 404)
        return res.status(404).json({ message: "match does'nt exist" });

    // if (exist == 409)
    //     return res.status(409).json({ message: "already empty" });

    return res.status(200).json({
        score: exist
    })
});