import Match from "../models/Match.js";

export function calculateScore(id, currentBall) {

    if (currentBall !== "W") {
        return Match.findOneAndUpdate(
            { id, balls: { $lt: 6 } },

            {
                $inc: {
                    balls: 1,
                    runs: currentBall
                },
                $push: {
                    over: currentBall
                }
            },
            { returnDocument: "after" }
        ).lean()
    }
    else {
        return Match.findOneAndUpdate({ id, balls: { $lt: 6 } },

            {
                $inc: {
                    balls: 1,
                    wickets: 1
                },
                $push: {
                    over: currentBall
                }
            },
            { returnDocument: "after" }

        ).lean()
    }
}