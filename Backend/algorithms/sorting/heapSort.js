const StepEngine = require("../../engine/stepEngine");

function heapSort(arr) {
  const engine = new StepEngine();
  const a = [...arr];
  const n = a.length;

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(a, n, i, engine);
  }

  engine.heapBuilt(a);

  // Extract elements one by one
  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    engine.swap(a, 0, i, `Swapping root ${a[i]} with ${a[0]}`);
    engine.markSorted(a, i);

    heapify(a, i, 0, engine);
  }

  if (n > 0) {
    engine.markSorted(a, 0);
  }

  return engine.getSteps();
}

function heapify(arr, n, i, engine) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  engine.heapify(arr, i, n);

  if (left < n) {
    engine.compare(arr, largest, left);
    if (arr[left] > arr[largest]) {
      largest = left;
    }
  }

  if (right < n) {
    engine.compare(arr, largest, right);
    if (arr[right] > arr[largest]) {
      largest = right;
    }
  }

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    engine.swap(arr, i, largest);
    heapify(arr, n, largest, engine);
  }
}

module.exports = heapSort;