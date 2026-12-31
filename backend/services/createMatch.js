import Match from "../models/Match.js";
import { generateBall } from "../utils/generateBall.js";
import { calculateScore } from "./calculateScore.js";

export async function createMatch(matchName, id) {

    const match = await Match.create({
        id: randomUUID(),
        team: req.body.team
    });

    return match;
}