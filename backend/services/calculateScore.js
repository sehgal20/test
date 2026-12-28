export function calculateScore(score,currentBall){
    score.balls++;
    if(currentBall !=="W")
        score.runs += currentBall; 
    else score.wickets++;

    return score;
}