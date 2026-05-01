import { useState } from "react";

export default function Button({ getJoke, buttonText }) {
  // const [buttonText, setButtonText] = useState("Get Today's Quote");

  return (
    <button
      type="button"
      onClick={getJoke}
      className=" text-white bg-emerald-300 border-0 py-2 px-8 focus:outline-none hover:bg-emerald-400 rounded text-lg mt-10 sm:mt-0"
    >
      {buttonText}
    </button>
  );
}
