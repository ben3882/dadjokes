import { useState } from "react";
import Head from "./Head.jsx";
import Joke from "./Joke.jsx";
import Button from "./Button.jsx";
import Footer from "./Footer.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col min-h-screen">
      <Head />
      <Joke />
      <Footer />
    </div>
  );
}

export default App;
