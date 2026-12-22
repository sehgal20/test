import { generateBall } from "../utils/generateBall.js";
import { calculateScore } from "./calculateScore.js";

export function startMatch(matchName) {

    const score = {
        team: matchName,
        runs: 0,
        wickets: 0,
        balls: 0
    };

    const timer = setInterval(() => {
        console.log(calculateScore(score, generateBall()));

        if (score.balls == 6) {
            console.log(`Total runs of team ${matchName} is ${score.runs}`)
            clearInterval(timer);
        }
    }, 1000);

}