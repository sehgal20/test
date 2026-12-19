// First attempt: replace the TODO with your own logic.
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
  const arr = new Array(balls.size);
  let runs = 0;
  for (let i = 0; i < balls.length; i++) {
    arr.push(runs += balls[i]);
  }
  return arr;
}

if (require.main === module) {
  console.log(totalRuns([1, 0, 4, 2, 6, 1]));
}

console.log(runningScore([1, 0, 4, 2, 6, 1]));

module.exports = { totalRuns };
