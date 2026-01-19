const readline = require('readline');

// ==========================================
// PART 1: The "Cycle Detector" (Union-Find)
// ==========================================
class UnionFind {
    constructor(elements) {
        // This map stores the "parent" of each node.
        // Initially, every node is its own parent (isolated).
        this.parent = {};
        elements.forEach(e => this.parent[e] = e);
    }

    // Find the representative (root) of the set that 'k' belongs to
    find(k) {
        if (this.parent[k] === k) return k;
        // Path compression: Point directly to the root for efficiency
        return this.parent[k] = this.find(this.parent[k]);
    }

    // Union (connect) two sets
    union(a, b) {
        const rootA = this.find(a);
        const rootB = this.find(b);

        if (rootA !== rootB) {
            this.parent[rootA] = rootB; // Merge the sets
            return true; // Connection successful
        }
        return false; // They were already connected (Cycle detected!)
    }
}

// ==========================================
// PART 2: Kruskal's Algorithm
// ==========================================
function kruskalMST(vertices, edges) {
    // 1. Sort edges by weight (cheapest cable first)
    edges.sort((a, b) => a.weight - b.weight);

    const uf = new UnionFind(vertices);
    const mst = [];
    let totalCost = 0;

    console.log("\n--- Processing Connections ---");

    for (let edge of edges) {
        // Try to connect the two computers
        if (uf.union(edge.u, edge.v)) {
            mst.push(edge);
            totalCost += edge.weight;
            console.log(`Accepted: ${edge.u} <--> ${edge.v} (Cost: ${edge.weight})`);
        } else {
            console.log(`Skipped:  ${edge.u} <--> ${edge.v} (Forms a Cycle)`);
        }
    }

    return { mst, totalCost };
}

// ==========================================
// PART 3: User Interface (The Bonus)
// ==========================================
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const vertices = new Set();
const edges = [];

console.log("Welcome to the Office Cable Optimizer!");
console.log("Enter connections in format: ComputerA ComputerB Cost");
console.log("Type 'run' to calculate MST or 'exit' to quit.");
console.log("Example: A B 10");

rl.on('line', (line) => {
    const input = line.trim().split(' ');

    if (input[0].toLowerCase() === 'exit') {
        rl.close();
    } 
    else if (input[0].toLowerCase() === 'run') {
        if (vertices.size < 2) {
            console.log("Not enough computers to form a network!");
        } else {
            const result = kruskalMST(Array.from(vertices), edges);
            console.log("\n=== FINAL RESULT ===");
            console.log("Selected Connections:", result.mst);
            console.log("Total Network Cost:", result.totalCost);
            console.log("====================");
        }
        process.exit(0);
    } 
    else if (input.length === 3) {
        const u = input[0];
        const v = input[1];
        const w = parseInt(input[2]);

        if (!isNaN(w)) {
            vertices.add(u);
            vertices.add(v);
            edges.push({ u, v, weight: w });
            console.log(`Added connection: ${u} - ${v} [${w}]`);
        } else {
            console.log("Invalid cost. Please enter a number.");
        }
    } else {
        console.log("Invalid format. Use: Node1 Node2 Cost");
    }
});