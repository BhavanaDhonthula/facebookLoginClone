import { useState } from "react";
import FBlogo from "./assets/FBlogo.png";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container h-screen bg-gray-100 flex mx-auto items-center justify-center ">
        <div className="left w-1/3 mx-14">
          <img src={FBlogo} alt="logo" className="w-80" />
          <p className="text-2xl mx-2 text-black">
            Facebook helps you connect and share with the people in your life.
          </p>
        </div>
        <div className="right flex flex-col bg-white p-8 rounded-xl w-1/4 text-lg relative">
          <input
            className="px-4 h-12 my-2  border border-gray-200 rounded-lg outline-blue-600"
            type="text"
            placeholder="Email address or phone number"
          />
          <input
            className="px-4 h-12 my-2 border border-gray-200 rounded-lg outline-blue-600"
            type="password"
            placeholder="Password"
          />
          <button className="bg-blue-600 hover:bg-blue-700 text-white my-2 py-3 rounded-md font-bold">
            Log In
          </button>
          <span className="text-blue-600 text-center text-sm my-3 cursor-pointer hover:underline">
            Forgotten password
          </span>
          <hr className="my-2" />
          <button className="bg-green-600 hover:bg-green-700 text-white my-2 py-3 px-4 mx-auto rounded-md font-bold w-fit">
            Create New Account
          </button>
          <span className="absolute -bottom-12 text-[16px]">
            <span className="font-bold hover:underline cursor-pointer">
              {`Create a page  `}
            </span>
            for a celebrity, brand or business.
          </span>
        </div>
      </div>
    </>
  );
}

export default App;
