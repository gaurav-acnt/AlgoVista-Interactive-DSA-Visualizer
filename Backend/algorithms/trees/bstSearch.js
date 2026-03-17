const StepEngine = require("../../engine/stepEngine");

function insertPlain(root, value) {
  if (!root) return { value, left: null, right: null };

  if (value < root.value) {
    root.left = insertPlain(root.left, value);
  } else {
    root.right = insertPlain(root.right, value);
  }

  return root;
}

function buildBST(values) {
  let root = null;
  for (const value of values) {
    root = insertPlain(root, value);
  }
  return root;
}

function bstSearch(values, target) {
  const engine = new StepEngine();
  const root = buildBST(values);

  if (!root) {
    engine.addStep({
      type: "treeInfo",
      tree: null,
      found: false,
      message: "BST is empty",
    });
    return engine.getSteps();
  }

  engine.addStep({
    type: "treeInfo",
    tree: JSON.parse(JSON.stringify(root)),
    target,
    message: `Starting BST search for ${target}`,
  });

  let current = root;

  while (current) {
    engine.visitNode(current.value, {
      tree: JSON.parse(JSON.stringify(root)),
      target,
      message: `Visiting node ${current.value}`,
    });

    if (current.value === target) {
      engine.addStep({
        type: "treeFound",
        tree: JSON.parse(JSON.stringify(root)),
        value: current.value,
        target,
        found: true,
        message: `Found target ${target} in BST`,
      });
      return engine.getSteps();
    }

    if (target < current.value) {
      if (current.left) {
        engine.traverseEdge(current.value, current.left.value, {
          tree: JSON.parse(JSON.stringify(root)),
          message: `Target ${target} is smaller, moving left`,
        });
      }
      current = current.left;
    } else {
      if (current.right) {
        engine.traverseEdge(current.value, current.right.value, {
          tree: JSON.parse(JSON.stringify(root)),
          message: `Target ${target} is larger, moving right`,
        });
      }
      current = current.right;
    }
  }

  engine.addStep({
    type: "treeNotFound",
    tree: JSON.parse(JSON.stringify(root)),
    target,
    found: false,
    message: `Target ${target} not found in BST`,
  });

  return engine.getSteps();
}

module.exports = bstSearch;