import { generateBall } from "../utils/generateBall.js";
import { calculateScore } from "./calculateScore.js";

export function createMatch(matchName,id) {

    const score = {
        id : id,
        team: matchName,
        runs: 0,
        wickets: 0,
        balls: 0,
        over : []
    };

    // const timer = setInterval(() => {
    //     console.log(calculateScore(score, generateBall()));

    //     if (score.balls == 6) {
    //         console.log(`Total runs of team ${matchName} is ${score.runs}`)
    //         clearInterval(timer);
    //     }
    // }, 1000);

    return score;
}