function knightMoves(startPosition, endPosition) {
    const shortestPath = findShortestPathBFS(startPosition, endPosition);
    
    console.log(`=> You made it in ${shortestPath.length - 1} moves! Here's your path:`);
    shortestPath.forEach(step => console.log(`   [${step}]`));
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

function findShortestPathBFS(startPosition, endPosition) {
    if (startPosition.toString() === endPosition.toString()) {
        return [startPosition];
    }
    
    const queue = [[startPosition]];
    const visited = new Set();
    visited.add(startPosition.toString());
    
    while (queue.length > 0) {
        const path = queue.shift();
        const current = path[path.length - 1];
        
        for (const nextPos of knightPath(current)) {
            const nextPosStr = nextPos.toString();
            
            if (nextPos.toString() === endPosition.toString()) {
                return [...path, nextPos];
            }
            
            if (!visited.has(nextPosStr)) {
                visited.add(nextPosStr);
                queue.push([...path, nextPos]);
            }
        }
    }
}

// Test it
knightMoves([0, 0], [1, 2]);
knightMoves([0, 0], [3, 3]);
knightMoves([0, 0], [7, 7]);




