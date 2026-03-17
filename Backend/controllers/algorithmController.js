const algorithmRegistry = require("../registry/algorithmRegistry");

exports.getAlgorithms = (req, res) => {
  const algorithms = Object.keys(algorithmRegistry).map((key) => {
    const algo = algorithmRegistry[key];

    return {
      id: key,
      name: algo.name,
      category: algo.category,
      structure: algo.type,
      timeComplexity: algo.timeComplexity,
      spaceComplexity: algo.spaceComplexity,
    };
  });

  res.json({
    success: true,
    algorithms,
  });
};