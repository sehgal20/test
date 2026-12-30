import mongoose from "mongoose";

const matchSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    team: { type: String, required: true },
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    balls: { type: Number, default: 0 },
    over: { type: [mongoose.Schema.Types.Mixed], default: [] }
}, { id: false });

export default mongoose.model("Match", matchSchema);