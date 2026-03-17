const StepEngine = require("../../engine/stepEngine");

function buildTreeFromArray(values) {
  if (!values || !values.length) return null;

  const nodes = values.map((value) =>
    value === null || value === undefined ? null : { value, left: null, right: null }
  );

  for (let i = 0; i < values.length; i++) {
    if (nodes[i] === null) continue;

    const leftIndex = 2 * i + 1;
    const rightIndex = 2 * i + 2;

    if (leftIndex < values.length) nodes[i].left = nodes[leftIndex];
    if (rightIndex < values.length) nodes[i].right = nodes[rightIndex];
  }

  return nodes[0];
}

function serializeTree(root) {
  return root;
}

function levelOrderTraversal(values) {
  const engine = new StepEngine();
  const root = buildTreeFromArray(values);

  if (!root) {
    engine.addStep({
      type: "treeInfo",
      tree: null,
      result: [],
      message: "Tree is empty",
    });
    return engine.getSteps();
  }

  const queue = [root];
  const result = [];

  engine.addStep({
    type: "treeInfo",
    tree: serializeTree(root),
    result: [],
    message: "Starting Level Order Traversal",
  });

  while (queue.length) {
    const node = queue.shift();

    engine.dequeueNode(node.value, queue.map((n) => n.value));

    result.push(node.value);
    engine.treeVisit(serializeTree(root), node.value, "levelorder");

    if (node.left) {
      queue.push(node.left);
      engine.enqueueNode(node.left.value, queue.map((n) => n.value));
      engine.traverseEdge(node.value, node.left.value);
    }

    if (node.right) {
      queue.push(node.right);
      engine.enqueueNode(node.right.value, queue.map((n) => n.value));
      engine.traverseEdge(node.value, node.right.value);
    }
  }

  engine.addStep({
    type: "treeResult",
    tree: serializeTree(root),
    result,
    message: `Level order traversal complete: ${result.join(" -> ")}`,
  });

  return engine.getSteps();
}

module.exports = levelOrderTraversal;