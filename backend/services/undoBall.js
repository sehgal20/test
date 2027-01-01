import Match from "../models/Match.js";

export async function undo(id) {

    const match = await Match.findOne({ id },).lean();
    if (!match) return 404;
    if (match.over.length === 0) return 409;
    const currentBall = match.over.at(-1);
    let updatedMatch;

    if (currentBall === "W") {
        updatedMatch = await Match.findOneAndUpdate(
            { id, over: match.over },

            {
                $inc: {
                    balls: -1,
                    wickets: -1
                },
                $pop: { over: 1 }
            },
            { returnDocument: "after" }
        ).lean()

    } else {
        updatedMatch = await Match.findOneAndUpdate(
            { id, over: match.over },
            {
                $inc: {
                    balls: -1,
                    runs: -(currentBall)
                },
                $pop: { over: 1 }
            },
            { returnDocument: "after" }
        ).lean()
    }

    if (!updatedMatch) return 409;
    return updatedMatch;

}