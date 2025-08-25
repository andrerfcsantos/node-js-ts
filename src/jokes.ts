// Typescript file to simulate a call to an external API
// and response validation and type inference using zod.

import axios from "axios";
import z from "zod";

const jokeSchema = z.object({
  type: z.string(),
  setup: z.string(),
  punchline: z.string(),
  id: z.number(),
});

type Joke = z.infer<typeof jokeSchema>;

const apiUrl = "https://official-joke-api.appspot.com";

async function getJoke(): Promise<Joke> {
  const joke = await axios.get(apiUrl + "/jokes/random");
  return jokeSchema.parse(joke.data);
}

async function getMathJoke(): Promise<Joke> {
  const joke = await axios.get(apiUrl + "/jokes/math");
  const parsedJoke = jokeSchema.parse(joke.data);
  return parsedJoke as Joke;
}

export { getJoke, getMathJoke, jokeSchema };
