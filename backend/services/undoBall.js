export function undo(id, matches) {
    let exist = matches.find(obj => obj.id === id);
    if (exist) {
        if (exist.balls > 0) {
            const current = exist.over.pop();
            exist.balls--;

            if (current === "W")
                exist.wickets--;
            else exist.runs -= current;

            return exist;
        } else {
            return 409;
        }
    } else {
        return 404;
    }
}