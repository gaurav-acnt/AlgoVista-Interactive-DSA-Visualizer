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

function postorderTraversal(values) {
  const engine = new StepEngine();
  const root = buildTreeFromArray(values);
  const result = [];

  function dfs(node) {
    if (!node) return;

    if (node.left) {
      engine.traverseEdge(node.value, node.left.value, {
        message: `Moving left from ${node.value} to ${node.left.value}`,
      });
    }
    dfs(node.left);

    if (node.right) {
      engine.traverseEdge(node.value, node.right.value, {
        message: `Moving right from ${node.value} to ${node.right.value}`,
      });
    }
    dfs(node.right);

    result.push(node.value);
    engine.treeVisit(root, node.value, "postorder");
  }

  if (!root) {
    engine.addStep({
      type: "treeInfo",
      tree: null,
      result: [],
      message: "Tree is empty",
    });
    return engine.getSteps();
  }

  engine.addStep({
    type: "treeInfo",
    tree: root,
    result: [],
    message: "Starting Postorder Traversal",
  });

  dfs(root);

  engine.addStep({
    type: "treeResult",
    tree: root,
    result,
    message: `Postorder traversal complete: ${result.join(" -> ")}`,
  });

  return engine.getSteps();
}

module.exports = postorderTraversal;