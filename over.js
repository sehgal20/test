// First attempt: replace the TODO with your own logic.

import { match } from "node:assert";

// Assume exactly six numbers. Return their total as a number.
function totalRuns(balls) {
  // TODO
  let total = 0;
  for (let i = 0; i < balls.length; i++) {
    total += balls[i];
  }
  return total;
}

function runningScore(balls) {
  // Your implementation
  const arr = [];
  let runs = 0;
  for (let i = 0; i < balls.length; i++) {
    arr.push(runs += balls[i]);
  }
  return arr;
}

function calculateScore(balls) {
  const obj = {
    runs: 0,
    wicket: 0,
    balls: 0
  }

  for (let i = 0; i < balls.length; i++) {
    if (balls[i] != "W") {
      obj.runs += balls[i];
      obj.balls++;
    }
    else {
      obj.wicket++;
      obj.balls++;
    }
  }

  return obj;
}


function generateOver(outcomes) {

  const arr = [];

  for (let i = 0; i < 6; i++) {
    arr.push(outcomes[Math.floor(Math.random() * outcomes.length)]);
  }
  return arr;
}



function onebyone() {
  const outcomes = [0, 1, 2, 3, 4, 5, 6, "W"];

  obj.balls++;
  let ball = outcomes[Math.floor(Math.random() * outcomes.length)];
  if (ball !== "W")
    obj.runs += ball;
  else obj.wicket++;
}


const obj = {
  runs: 0,
  wicket: 0,
  balls: 0
}


function generateBall() {
  // Generate and return one random delivery
  const outcomes = [0, 1, 2, 3, 4, 5, 6, "W"];
  return outcomes[Math.floor(Math.random() * outcomes.length)];
}


function startMatch(matchName) {
  // Create independent score object

  const obj = {
    [matchName]: {
      team : [matchName],
      runs: 0,
      wicket: 0,
      balls: 0,
    }
  };

  // console.log("hello", obj[matchName].runs)

  const timer = setInterval(() => {
    obj[matchName].balls++;
    let ball = generateBall()
    if (ball !== "W")
      obj[matchName].runs += ball;
    else obj[matchName].wicket++;
    console.log(obj[matchName]);
    if (obj[matchName].balls == 6)
    {
      console.log(`Total runs of ${obj[matchName].team} is `, obj[matchName].runs);
      clearInterval(timer);
    }
  }, (1000)
  );


  // Start timer

  // Update score

  // Stop timer

}






if (import.meta.main) {
  // console.log(totalRuns([1, 0, 4, 2, 6, 1]));
  // console.log(runningScore([1, 0, 4, 2, 6, 1]));
  // console.log(calculateScore(["W", 4, "W", 6, 1, 0]));
  // let over = generateOver([0, 1, 2, 3, 4, 5, 6, "W"]);
  // console.log(calculateScore(over));

  // const timer = setInterval(() => {
  //   onebyone();
  //   console.log(obj);

  //   if (obj.balls === 6) {
  //     clearInterval(timer);
  //   }
  // }, 1000);

  startMatch("India");
  startMatch("Australia");

}



export { totalRuns };
