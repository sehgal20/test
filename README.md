<<<<<<< HEAD
# Gully Cricket | Sahil’s practice week
17–23 December 2026 · https://github.com/sehgal20/gully-cricket

Extract the ZIP. Open the folder containing over.js in VS Code. In Terminal → New Terminal run node -v (use Node 22+). No npm install on Day 1. This is an independent exercise folder. Keep the original repo separate.

## Start here
Open over.js. Change only the function body. For six numbers return one number. Run node over.js and then node --test over.test.js. The untouched starter prints undefined and fails all six tests. Read the first actual versus expected difference. Send your attempt before moving on. A failed attempt is useful.

## Daily routine
Allow 30 min for recall, 2 h for the smallest working feature, 90 min for an extension, 1 h for testing, 1 h for tracing the original project, 45 min for one coding problem, 30 min for speaking, 45 min for targeted applications and follow-ups, and 2 h for meals, breaks and buffer. Split longer blocks. If time is short, do recall, the smallest feature and a spoken recap. Carry unfinished work forward.

## 1 · One over
- [ ] Pass the supplied tests. Explain the running total after each iteration.
- [ ] In a separate function produce running totals [1,1,5,7,13,14]. Then support 'W' as one wicket, one ball and zero runs. [1,'W',0,4,2,6] finishes at 13/1.
- [ ] Generate six outcomes from [0,1,2,3,4,6,'W']. Keep randomness outside scoring. Replay the generated array and compare results.
- [ ] Trace where the original backend handles a delivery. Write down the file and function. Coding drill — count each outcome. Explain why returning a value helps testing.

## 2 · Live events
- [ ] In a new practice backend use npm init -y and npm install express socket.io socket.io-client. Keep data in memory. Start locally with simulated scores and no real accounts. Build a GET score route and a POST delivery route.
- [ ] Attach Socket.IO to the HTTP server. Subscribe two Node clients to match A and one to B. After a successful write notify A and fetch the score again. Use your own route and event names. Check backend/server.js against your design.
- [ ] Verify B stays quiet and a new subscriber can fetch the latest total. Drill — remove duplicate IDs with Set. Explain what a spectator misses while offline.

## 3 · React spectator
- [ ] Create a Vite React client. Render a score, loading state and error message. Add plain scorer buttons. Use the Day 2 API.
- [ ] Subscribe and clean up listeners in useEffect. Open two tabs. Score once, navigate away and back, score again. Verify one refresh per event. Compare the original frontend subscription and Vite proxy.
- [ ] Drill — find the highest-scoring over. Explain which component owns each piece of state.

## 4 · Persistence
- [ ] Use Mongoose with an isolated local practice database. Save deliveries by match and sequence. Read them in order and rebuild the total. Notify only after a successful save.
- [ ] Restart the server. Check that the score survives. Retry a delivery with the same ID and prevent double counting. Compare the original match, innings and delivery models.
- [ ] Drill — group deliveries by match. Explain why saving only the total makes corrections difficult.

## 5 · Two innings
- [ ] Use two small teams, a toss decision and one over per side. A wide adds one run and consumes no legal ball. Keep other extras for later. Track legal balls as an integer.
- [ ] First team scores 14. Verify a chase ends immediately at 15, six balls ending at 14 tie, and six ending at 13 lose. Reject further scoring. Compare the original innings transition.
- [ ] Drill — find the first ball reaching a target. Explain why 0.5 overs becomes 1.0 after one legal ball.

## 6 · Who can score?
- [ ] Trace registration, login, JWT verification and match ownership in the original backend. In the practice app protect writes, leave public reads open and check ownership on the server.
- [ ] Test guest read, unauthenticated write (401), unrelated host write (403) and owner write. Check that rejected writes never trigger score updates.
- [ ] Drill — find shared player IDs between rosters. Explain authentication versus authorization with those cases.

## 7 · Interview rehearsal
- [ ] Rebuild the scorer from memory in 30 min. Run the tests. Trace a click through React, HTTP, Express, MongoDB, Socket.IO and the public refresh.
- [ ] Demonstrate reconnect, a duplicate request and a denied write. Explain one limitation of your design. Read the original tournament, QR sharing and player stats flows and list the files still to study.
- [ ] Timed drill — compute the best consecutive six-ball window. Give a 90-second demo, then answer five follow-ups without notes. Write one resume bullet based only on demonstrated work.

## Check-in after each session
Copy this into chat with your code. Remove credentials and private data.

Day / exercise —
Expected / actual —
What I wrote independently —
What I looked up —
Why I think it works or fails —
My spoken answer in two sentences —
Next recall task —

For coaching in a new chat, ask for one Gully Cricket exercise at a time, hints before full solutions, a review of correctness, readability, tests and explanation, then one interview follow-up. Include this file and your latest attempt.
=======
# test
>>>>>>> origin/main
