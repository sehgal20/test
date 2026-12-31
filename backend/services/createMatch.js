import Match from "../models/Match.js";

export async function createMatch(matchName, id) {

    const match = await Match.create({
        id: id,
        team: matchName
    });

    return match;
}