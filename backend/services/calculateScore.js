export function calculateScore(score, currentBall) {
    score.balls++;
    score.over.push(currentBall);
    if (currentBall !== "W"){
        score.runs += currentBall;
    }
    else score.wickets++;

    return score;
}