const StepEngine = require("../../engine/stepEngine");

function insertNode(root, value, engine) {
  if (!root) {
    const newRoot = { value, left: null, right: null };
    engine.treeInsert(newRoot, value, null);
    return newRoot;
  }

  let current = root;

  while (true) {
    engine.visitNode(current.value, {
      tree: JSON.parse(JSON.stringify(root)),
      message: `Checking node ${current.value} for insertion of ${value}`,
    });

    if (value < current.value) {
      if (!current.left) {
        current.left = { value, left: null, right: null };
        engine.treeInsert(root, value, current.value);
        break;
      } else {
        engine.traverseEdge(current.value, current.left.value, {
          tree: JSON.parse(JSON.stringify(root)),
          message: `Moving left from ${current.value} to ${current.left.value}`,
        });
        current = current.left;
      }
    } else {
      if (!current.right) {
        current.right = { value, left: null, right: null };
        engine.treeInsert(root, value, current.value);
        break;
      } else {
        engine.traverseEdge(current.value, current.right.value, {
          tree: JSON.parse(JSON.stringify(root)),
          message: `Moving right from ${current.value} to ${current.right.value}`,
        });
        current = current.right;
      }
    }
  }

  return root;
}

function bstInsert(values, insertValue) {
  const engine = new StepEngine();

  if (!Array.isArray(values) || values.length === 0) {
    const root = { value: insertValue, left: null, right: null };
    engine.treeInsert(root, insertValue, null);
    engine.addStep({
      type: "treeResult",
      tree: root,
      inserted: insertValue,
      message: `BST created with root ${insertValue}`,
    });
    return engine.getSteps();
  }

  let root = null;

  for (const value of values) {
    root = insertNode(root, value, engine);
  }

  engine.addStep({
    type: "treeInfo",
    tree: JSON.parse(JSON.stringify(root)),
    message: `Initial BST built successfully`,
  });

  root = insertNode(root, insertValue, engine);

  engine.addStep({
    type: "treeResult",
    tree: JSON.parse(JSON.stringify(root)),
    inserted: insertValue,
    message: `Inserted ${insertValue} into BST`,
  });

  return engine.getSteps();
}

module.exports = bstInsert;