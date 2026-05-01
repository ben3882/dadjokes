import { useState } from "react";
import Button from "./Button";

export default function Joke() {
  const [joke, setJoke] = useState("Get A Punny Dad Joke!");
  const [buttonText, setButtonText] = useState("Get A Joke!");
  // 1. We mark the function as 'async' so we can use 'await' inside it
  async function getJoke() {
    try {
      // 2. The 'await' pauses this function until the network request finishes
      const response = await fetch(
        "https://dad-jokes-api.habaneropress.com/api/jokes/random",
      );

      // 3. Always check if the response is okay (status 200)
      if (!response.ok) {
        throw new Error("Could not fetch the quote");
      }

      // 4. We must await the conversion of the data into a JSON object
      const data = await response.json();

      // 5. dad-jokes-api returns an object with a 'joke' property
      const joke = data.joke;

      console.log(`"${joke}"`);
      const newJoke = `${joke}`;

      // You could then update your HTML here:
      // document.getElementById('quote-box').innerText = quote;
      setJoke(newJoke);
      setButtonText("Get another joke!");
    } catch (error) {
      // 6. If the internet is down or the URL is wrong, this block catches it
      console.error("Oops, something went wrong:", error);
    }
  }

  // Call the function
  return (
    <>
      <main className="container px-5 py-24 mx-auto flex">
        <div className="lg:w-2/3 flex flex-col sm:flex-row sm:items-center items-start mx-auto">
          <blockquote className="grow sm:pr-16 text-2xl font-medium title-font text-gray-900">
            {joke}
          </blockquote>
          <Button getJoke={getJoke} buttonText={buttonText} />
        </div>
      </main>
    </>
  );
}
