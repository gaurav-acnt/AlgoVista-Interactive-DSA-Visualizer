const StepEngine = require("../../engine/stepEngine");

function mergeIntervals(intervals) {
  const engine = new StepEngine();

  if (!intervals || !intervals.length) {
    return engine.getSteps();
  }

  const sorted = intervals.map((item) => [...item]).sort((a, b) => a[0] - b[0]);

  engine.intervalSorted(sorted);

  const merged = [[...sorted[0]]];
  engine.intervalPush(sorted, merged, 0);

  for (let i = 1; i < sorted.length; i++) {
    const lastMergedIndex = merged.length - 1;
    engine.intervalCompare(sorted, i, lastMergedIndex);

    const last = merged[lastMergedIndex];
    const current = sorted[i];

    if (current[0] <= last[1]) {
      last[1] = Math.max(last[1], current[1]);
      engine.intervalMerge(sorted, merged, i, lastMergedIndex);
    } else {
      merged.push([...current]);
      engine.intervalPush(sorted, merged, i);
    }
  }

  return engine.getSteps();
}

module.exports = mergeIntervals;