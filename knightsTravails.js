function knightMoves(startPosition, endPosition) {
    const allPaths = findAllPossiblePaths(startPosition, endPosition);
    const shortest = findShortestPath(allPaths);

    console.log(`=> You made it in ${shortest.length - 1} moves! Here's your path:`);
    shortest.forEach(step => console.log(`   [${step}]`));
}

function knightPath(position) {
    const [x, y] = position;

    const possibleMoves = [
        [x - 2, y - 1], [x - 2, y + 1],
        [x + 2, y - 1], [x + 2, y + 1],
        [x - 1, y - 2], [x - 1, y + 2],
        [x + 1, y - 2], [x + 1, y + 2],
    ];

    return possibleMoves.filter(([r, c]) => r >= 0 && r <= 7 && c >= 0 && c <= 7);
}

function findAllPossiblePaths(startPosition, endPosition) {
    const queue = [[startPosition]];
    const visited = new Set();
    visited.add(startPosition.toString());

    const allShortestPaths = [];
    let shortestLength = Infinity;

    while (queue.length > 0) {
        const path = queue.shift();
        const current = path[path.length - 1];

        if (current.toString() === endPosition.toString()) {
            if (path.length <= shortestLength) {
                shortestLength = path.length;
                allShortestPaths.push(path);
            }
            continue;
        }

        if (path.length >= shortestLength) continue;

        for (const nextPos of knightPath(current)) {
            if (!visited.has(nextPos.toString())) {
                queue.push([...path, nextPos]);
            }
        }

        visited.add(current.toString());
    }

    return allShortestPaths;
}

function findShortestPath(allPaths) {
    return allPaths.reduce((shortest, path) =>
        path.length < shortest.length ? path : shortest
    );
}

// Example usage
knightMoves([0,0], [1,2]);
knightMoves([0,0], [3,3]);
knightMoves([3,3], [0,0]);
knightMoves([0,0], [7,7]);


