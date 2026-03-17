const StepEngine = require("../../engine/stepEngine");

function slidingWindowMaximum(arr, k) {
  const engine = new StepEngine();
  const a = [...arr];
  const deque = [];
  const output = [];

  if (!a.length || k <= 0 || k > a.length) {
    return engine.getSteps();
  }

  for (let i = 0; i < a.length; i++) {
    const start = Math.max(0, i - k + 1);
    engine.window(a, start, i, k);

    while (deque.length && deque[0] <= i - k) {
      const removed = deque.shift();
      engine.dequePop(a, deque, removed, "out of window");
    }

    while (deque.length && a[deque[deque.length - 1]] <= a[i]) {
      const removed = deque.pop();
      engine.dequePop(a, deque, removed, "smaller than current element");
    }

    deque.push(i);
    engine.dequePush(a, deque, i);

    if (i >= k - 1) {
      output.push(a[deque[0]]);
      engine.windowMax(a, i - k + 1, i, deque[0], output, deque, k);
    }
  }

  return engine.getSteps();
}

module.exports = slidingWindowMaximum;