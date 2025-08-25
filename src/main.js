// Main Javascript file with imports from Javascript and typescript files

import { add, subtract } from "./math.js";
import { exp } from "./exp.js";
import { getJoke } from "./jokes.js";

async function main() {
  const joke = await getJoke();

  console.log("add(5, 3) =", add(5, 3));
  console.log("subtract(5, 3) =", subtract(5, 3));
  console.log("exp(2, 3) =", exp(2, 3));

  console.log(joke.setup);
  await new Promise((resolve) => setTimeout(resolve, 3000));
  console.log(joke.punchline);
}

await main();
