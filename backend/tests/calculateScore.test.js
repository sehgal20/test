// import test from "node:test";
// import assert from "node:assert/strict";
// import { calculateScore } from "../services/calculateScore.js";

// test("Six runs added correctly", () => {
//     const score = {
//         runs: 10,
//         wickets: 1,
//         balls: 3
//     };

//     const result = calculateScore(score, 6);

//     assert.deepEqual(result, {
//         runs: 16,
//         wickets: 1,
//         balls: 4
//     });
// });


// test("Dot ball", () => {
//     const score = {
//         runs: 10,
//         wickets: 1,
//         balls: 3
//     };

//     const result = calculateScore(score, 0);

//     assert.deepEqual(result, {
//         runs: 10,
//         wickets: 1,
//         balls: 4
//     });
// });


// test("Wicket", () => {
//     const score = {
//         runs: 10,
//         wickets: 1,
//         balls: 3
//     };

//     const result = calculateScore(score, "W");

//     assert.deepEqual(result, {
//         runs: 10,
//         wickets: 2,
//         balls: 4
//     });
// });


// test("Boundary", () => {
//     const score = {
//         runs: 10,
//         wickets: 1,
//         balls: 3
//     };

//     const result = calculateScore(score, 4);

//     assert.deepEqual(result, {
//         runs: 14,
//         wickets: 1,
//         balls: 4
//     });
// });


// test("First delivery", () => {
//     const score = {
//         runs: 0,
//         wickets: 0,
//         balls: 0
//     };

//     const result = calculateScore(score, 1);

//     assert.deepEqual(result, {
//         runs: 1,
//         wickets: 0,
//         balls: 1
//     });
// });


// test("Last delivery", () => {
//     const score = {
//         runs: 20,
//         wickets: 2,
//         balls: 5
//     };

//     const result = calculateScore(score, 6);

//     assert.deepEqual(result, {
//         runs: 26,
//         wickets: 2,
//         balls: 6
//     });
// });