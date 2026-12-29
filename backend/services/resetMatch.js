export function reset(id, matches) {
    let exist = matches.find(obj => obj.id === id);
    if (exist) {
        if (exist.balls > 0) {
            exist.over.length = 0;
            exist.balls = 0;
            exist.wickets = 0;
            exist.runs = 0;
            return exist;
        } else {
            return 409;
        }
    } else {
        return 404;
    }
}