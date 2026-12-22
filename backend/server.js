import { startMatch } from './services/startMatch.js';
import express from 'express';

const app = express();

app.get("/api/score",(req,res)=>{
    res.json(startMatch("India"));
})

// console.log(startMatch("India"));

app.listen(5000,()=>{
    console.log('Server started on 5000')
})

