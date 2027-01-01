import Match from "../models/Match.js";

export function delteMatch(id){
    return Match.findOneAndDelete(
        { id }
    ).lean();
}