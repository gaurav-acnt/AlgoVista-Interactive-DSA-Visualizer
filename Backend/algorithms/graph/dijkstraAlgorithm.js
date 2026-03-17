const StepEngine = require("../../engine/stepEngine");

function dijkstraAlgorithm(graph, startNode) {
  const engine = new StepEngine();

  if (!graph || startNode === undefined || startNode === null) {
    return engine.getSteps();
  }

  const distances = {};
  const visited = new Set();
  const previous = {};
  const nodes = Object.keys(graph);

  for (const node of nodes) {
    distances[node] = Infinity;
    previous[node] = null;
  }

  distances[startNode] = 0;

  engine.addStep({
    type: "distanceInit",
    graph,
    distances: { ...distances },
    previous: { ...previous },
    current: startNode,
    message: `Initialized distances with start node ${startNode}`,
  });

  while (visited.size < nodes.length) {
    let currentNode = null;
    let minDistance = Infinity;

    for (const node of nodes) {
      if (!visited.has(node) && distances[node] < minDistance) {
        minDistance = distances[node];
        currentNode = node;
      }
    }

    if (currentNode === null) break;

    visited.add(currentNode);

    engine.visitNode(currentNode, {
      graph,
      visited: [...visited],
      distances: { ...distances },
      previous: { ...previous },
      current: currentNode,
      message: `Visiting node ${currentNode} with current distance ${distances[currentNode]}`,
    });

    for (const [neighbor, weight] of graph[currentNode] || []) {
      engine.traverseEdge(currentNode, neighbor, {
        graph,
        visited: [...visited],
        distances: { ...distances },
        previous: { ...previous },
        current: currentNode,
        weight,
        message: `Checking edge ${currentNode} -> ${neighbor} with weight ${weight}`,
      });

      if (!visited.has(neighbor)) {
        const newDistance = distances[currentNode] + weight;

        if (newDistance < distances[neighbor]) {
          distances[neighbor] = newDistance;
          previous[neighbor] = currentNode;

          engine.addStep({
            type: "distanceUpdate",
            graph,
            distances: { ...distances },
            previous: { ...previous },
            current: neighbor,
            from: currentNode,
            to: neighbor,
            weight,
            message: `Updated distance of ${neighbor} to ${newDistance} via ${currentNode}`,
          });
        }
      }
    }
  }

  engine.addStep({
    type: "complete",
    graph,
    distances: { ...distances },
    previous: { ...previous },
    visited: [...visited],
    message: "Dijkstra algorithm completed",
  });

  return engine.getSteps();
}

module.exports = dijkstraAlgorithm;