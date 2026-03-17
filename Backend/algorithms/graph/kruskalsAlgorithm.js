const StepEngine = require("../../engine/stepEngine");

function find(parent, node) {
  if (parent[node] !== node) {
    parent[node] = find(parent, parent[node]);
  }
  return parent[node];
}

function union(parent, rank, x, y) {
  const rootX = find(parent, x);
  const rootY = find(parent, y);

  if (rootX === rootY) return false;

  if (rank[rootX] < rank[rootY]) {
    parent[rootX] = rootY;
  } else if (rank[rootX] > rank[rootY]) {
    parent[rootY] = rootX;
  } else {
    parent[rootY] = rootX;
    rank[rootX]++;
  }

  return true;
}

function kruskalsAlgorithm(graph) {
  const engine = new StepEngine();

  if (!graph) {
    return engine.getSteps();
  }

  const parent = {};
  const rank = {};
  const edges = [];
  const mstEdges = [];
  let totalWeight = 0;

  for (const node of Object.keys(graph)) {
    parent[node] = node;
    rank[node] = 0;

    for (const [neighbor, weight] of graph[node]) {
      if (String(node) < String(neighbor)) {
        edges.push([node, neighbor, weight]);
      }
    }
  }

  edges.sort((a, b) => a[2] - b[2]);

  engine.addStep({
    type: "edgeSort",
    graph,
    edges: [...edges],
    parent: { ...parent },
    rank: { ...rank },
    message: "Sorted all edges by weight",
  });

  for (const [from, to, weight] of edges) {
    engine.traverseEdge(from, to, {
      graph,
      edges: [...edges],
      mstEdges: [...mstEdges],
      parent: { ...parent },
      rank: { ...rank },
      weight,
      message: `Checking edge ${from} - ${to} with weight ${weight}`,
    });

    if (union(parent, rank, from, to)) {
      mstEdges.push({ from, to, weight });
      totalWeight += weight;

      engine.addStep({
        type: "mstEdge",
        graph,
        mstEdges: [...mstEdges],
        parent: { ...parent },
        rank: { ...rank },
        from,
        to,
        weight,
        totalWeight,
        message: `Added edge ${from} - ${to} with weight ${weight} to MST`,
      });
    } else {
      engine.addStep({
        type: "cycleSkip",
        graph,
        mstEdges: [...mstEdges],
        parent: { ...parent },
        rank: { ...rank },
        from,
        to,
        weight,
        totalWeight,
        message: `Skipping edge ${from} - ${to} because it forms a cycle`,
      });
    }
  }

  engine.addStep({
    type: "complete",
    graph,
    mstEdges: [...mstEdges],
    totalWeight,
    parent: { ...parent },
    rank: { ...rank },
    message: `Kruskal's algorithm completed with total weight ${totalWeight}`,
  });

  return engine.getSteps();
}

module.exports = kruskalsAlgorithm;