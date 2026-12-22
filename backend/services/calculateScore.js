export function calculateScore(score,ball){
    score.balls++;
    if(ball !=="W")
        score.runs += ball; 
    else score.wickets++;

    return score;
}