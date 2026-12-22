import { startMatch } from './services/startMatch.js';
import express from 'express';

const app = express();
app.use(express.json());

const matches = [];

console.log(matches);

function check(name) {
    if (matches.some(obj => obj.team === name)) 
        return false;
    else {
        let temp = (startMatch(name, matches.length));
        matches.push(temp);
        return temp;
    }
}

app.post("/api/match", (req, res) => {
    let value = check(req.body.team);
    if (value) {
        res.status(201).json({
            score: value
        })
    }
    else {
        res.status(400).json({
            message: "Match already exists"
        })
    }

})

// app.get("/api/score",(req,res)=>{
//     res.json(startMatch("India"));
// })

// console.log(startMatch("India"));

app.listen(5000, () => {
    console.log('Server started on 5000')
})

