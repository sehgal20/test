import { startMatch } from './services/startMatch.js';
import express from 'express';

const app = express();

app.listen(5000,()=>{
    console.log('Server started on 5000')
})

startMatch("India");
startMatch("Australia");