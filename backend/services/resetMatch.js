import Match from "../models/Match.js";

export function reset(id) {

    return Match.findOneAndUpdate(
        { id , balls: { $gt: 0 }},
        {
            $set: {
                runs: 0,
                wickets: 0,
                balls: 0,
                over: []
            }
        },
        { returnDocument : "after"}
    ).lean()
}