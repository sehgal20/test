import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "../app.js";

test("Create a new match", async () => {

    const response = await request(app)
        .post("/api/create")
        .send({ team: "India" });

        console.log(response.body);

    assert.equal(response.status, 201);
    assert.equal(response.body.match.team, "India");
    assert.equal(response.body.match.runs, 0);
    assert.equal(response.body.match.wickets, 0);
    assert.equal(response.body.match.balls, 0);
    assert.ok(response.body.match.id);

});