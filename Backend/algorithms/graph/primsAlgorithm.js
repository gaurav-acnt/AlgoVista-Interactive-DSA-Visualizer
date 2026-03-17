const StepEngine = require("../../engine/stepEngine");

function primsAlgorithm(graph, startNode) {
  const engine = new StepEngine();

  if (!graph || startNode === undefined || startNode === null) {
    return engine.getSteps();
  }

  const visited = new Set();
  const mstEdges = [];
  let totalWeight = 0;

  visited.add(startNode);

  engine.visitNode(startNode, {
    graph,
    visited: [...visited],
    mstEdges: [...mstEdges],
    totalWeight,
    current: startNode,
    message: `Starting Prim's algorithm from node ${startNode}`,
  });

  while (visited.size < Object.keys(graph).length) {
    let minEdge = null;

    for (const node of visited) {
      for (const [neighbor, weight] of graph[node] || []) {
        engine.traverseEdge(node, neighbor, {
          graph,
          visited: [...visited],
          mstEdges: [...mstEdges],
          totalWeight,
          current: node,
          weight,
          message: `Considering edge ${node} -> ${neighbor} with weight ${weight}`,
        });

        if (!visited.has(neighbor)) {
          if (!minEdge || weight < minEdge.weight) {
            minEdge = { from: node, to: neighbor, weight };
          }
        }
      }
    }

    if (!minEdge) break;

    visited.add(minEdge.to);
    mstEdges.push(minEdge);
    totalWeight += minEdge.weight;

    engine.addStep({
      type: "mstEdge",
      graph,
      visited: [...visited],
      mstEdges: [...mstEdges],
      totalWeight,
      from: minEdge.from,
      to: minEdge.to,
      weight: minEdge.weight,
      current: minEdge.to,
      message: `Added edge ${minEdge.from} -> ${minEdge.to} with weight ${minEdge.weight} to MST`,
    });
  }

  engine.addStep({
    type: "complete",
    graph,
    visited: [...visited],
    mstEdges: [...mstEdges],
    totalWeight,
    message: `Prim's algorithm completed with total weight ${totalWeight}`,
  });

  return engine.getSteps();
}

module.exports = primsAlgorithm;