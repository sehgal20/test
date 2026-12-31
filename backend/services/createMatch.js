import { randomUUID } from "node:crypto";
import Match from "../models/Match.js";
import { generateBall } from "../utils/generateBall.js";
import { calculateScore } from "./calculateScore.js";

export async function createMatch(matchName, id) {

    const match = await Match.create({
        id: id,
        team: matchName
    });

    return match;
}