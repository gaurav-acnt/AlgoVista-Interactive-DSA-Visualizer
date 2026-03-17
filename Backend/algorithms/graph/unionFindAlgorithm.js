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

function unionFindAlgorithm(graph) {
  const engine = new StepEngine();

  if (!graph) {
    return engine.getSteps();
  }

  const parent = {};
  const rank = {};
  const edges = [];

  for (const node of Object.keys(graph)) {
    parent[node] = node;
    rank[node] = 0;

    for (const [neighbor, weight] of graph[node]) {
      if (String(node) < String(neighbor)) {
        edges.push([node, neighbor, weight]);
      }
    }
  }

  engine.addStep({
    type: "disjointInit",
    graph,
    parent: { ...parent },
    rank: { ...rank },
    edges: [...edges],
    message: "Initialized disjoint sets",
  });

  for (const [from, to, weight] of edges) {
    const rootFrom = find(parent, from);
    const rootTo = find(parent, to);

    engine.addStep({
      type: "findSet",
      graph,
      parent: { ...parent },
      rank: { ...rank },
      from,
      to,
      rootFrom,
      rootTo,
      weight,
      message: `Find(${from}) = ${rootFrom}, Find(${to}) = ${rootTo}`,
    });

    if (rootFrom !== rootTo) {
      union(parent, rank, from, to);

      engine.addStep({
        type: "unionSet",
        graph,
        parent: { ...parent },
        rank: { ...rank },
        from,
        to,
        weight,
        message: `Union performed for ${from} and ${to}`,
      });
    } else {
      engine.addStep({
        type: "sameSet",
        graph,
        parent: { ...parent },
        rank: { ...rank },
        from,
        to,
        weight,
        message: `${from} and ${to} are already in the same set`,
      });
    }
  }

  engine.addStep({
    type: "complete",
    graph,
    parent: { ...parent },
    rank: { ...rank },
    message: "Union Find operations completed",
  });

  return engine.getSteps();
}

module.exports = unionFindAlgorithm;