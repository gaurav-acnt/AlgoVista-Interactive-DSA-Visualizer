const StepEngine = require("../../engine/stepEngine");

function coinChange(coins, amount) {
  const engine = new StepEngine();

  if (
    !Array.isArray(coins) ||
    coins.length === 0 ||
    amount === undefined ||
    amount === null ||
    Number.isNaN(Number(amount)) ||
    Number(amount) < 0
  ) {
    engine.error("Please provide valid coins array and amount");
    return engine.getSteps();
  }

  const cleanCoins = coins
    .map((coin) => Number(coin))
    .filter((coin) => !Number.isNaN(coin) && coin > 0);

  amount = Number(amount);

  if (cleanCoins.length === 0) {
    engine.error("Coins must be positive numbers");
    return engine.getSteps();
  }

  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  const formatDp = () => dp.map((val) => (val === Infinity ? "∞" : val));

  engine.init(formatDp(), "Initialized dp array with dp[0] = 0 and rest = ∞");

  for (let i = 0; i < cleanCoins.length; i++) {
    const coin = cleanCoins[i];

    engine.coin(formatDp(), coin, `Processing coin ${coin}`);

    for (let currAmount = coin; currAmount <= amount; currAmount++) {
      engine.compare(
        formatDp(),
        currAmount,
        [currAmount - coin],
        `Checking if coin ${coin} can improve dp[${currAmount}]`
      );

      if (dp[currAmount - coin] !== Infinity) {
        const newValue = dp[currAmount - coin] + 1;

        if (newValue < dp[currAmount]) {
          dp[currAmount] = newValue;
          engine.update(
            formatDp(),
            currAmount,
            [currAmount - coin],
            `Updated dp[${currAmount}] = ${newValue}`
          );
        }
      }
    }
  }

  const answer = dp[amount] === Infinity ? -1 : dp[amount];

  if (answer === -1) {
    engine.result(formatDp(), amount, answer, `Amount ${amount} cannot be formed using given coins`);
  } else {
    engine.result(formatDp(), amount, answer, `Minimum coins needed for amount ${amount} = ${answer}`);
  }

  return engine.getSteps();
}

module.exports = coinChange;