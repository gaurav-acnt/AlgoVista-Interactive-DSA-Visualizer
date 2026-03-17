const StepEngine = require("../../engine/stepEngine");

function fibonacciDP(n) {
  const engine = new StepEngine();

  if (n === undefined || n === null || Number.isNaN(Number(n)) || Number(n) < 0) {
    engine.error("Please provide a valid non-negative integer n");
    return engine.getSteps();
  }

  n = Number(n);

  if (n === 0) {
    const dp = [0];
    engine.init(dp, "Base case: Fibonacci(0) = 0");
    return engine.getSteps();
  }

  const dp = new Array(n + 1).fill(0);
  dp[0] = 0;
  dp[1] = 1;

  engine.init([...dp], "Initialized dp[0] = 0 and dp[1] = 1");

  for (let i = 2; i <= n; i++) {
    engine.compare([...dp], i, [i - 1, i - 2], `Calculating dp[${i}] using dp[${i - 1}] and dp[${i - 2}]`);

    dp[i] = dp[i - 1] + dp[i - 2];

    engine.update([...dp], i, [i - 1, i - 2], `Updated dp[${i}] = ${dp[i]}`);
  }

  engine.result([...dp], n, dp[n], `Final answer: Fibonacci(${n}) = ${dp[n]}`);
  return engine.getSteps();
}

module.exports = fibonacciDP;