import { useState } from "react";
import { LC, NC, SC, UC } from "./data/passChar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [upperCase, setUpperCase] = useState(false);
  const [lowerCase, setLowerCase] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);
  const [passwordlen, setpasswordlen] = useState(10);
  const [fPass, setPass] = useState("");

  let createPassword = () => {
    let setchar = "";
    let finalpass = "";
    if (upperCase || lowerCase || numbers || symbols) {
      if (upperCase) setchar += UC;
      if (lowerCase) setchar += LC;
      if (numbers) setchar += NC;
      if (symbols) setchar += SC;
      for (let i = 0; i < passwordlen; i++) {
        finalpass += setchar.charAt(Math.floor(Math.random() * setchar.length));
      }
      setPass(finalpass);
    } else {
      toast.error("Please select any checkbox ⚠️");
    }
  };
  let copypass = () => {
    if (!fPass) {
      toast.error("No password to copy ⚠️");
      return;
    }
    // Try navigator.clipboard first (works on HTTPS or localhost)
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(fPass);
      toast.success("password copied successfully 🎉");
    } else {
      // Fallback for HTTP
      const input = document.createElement("input");
      input.value = fPass;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      toast.success("password copied success 🎉");
    }
  };

  return (
    <>
      <div className="min-h-screen w-full bg-blue-400 flex items-center justify-center">
        <div className="h-100 w-100 bg-blue-800 text-white">
          <h1 className="text-center text-2xl font-bold m-5 ">
            Password Generator
          </h1>
          <div className="flex flex-1 gap-4">
            <input
              type="text"
              className="bg-gray-900 ml-4 p-2 rounded text-white flex-1"
              value={fPass}
              readOnly
            />
            <button
              className="bg-amber-50 px-4 py-2 rounded text-black cursor-pointer mr-5 flex-1 max-w-xs"
              onClick={copypass}
            >
              Copy
            </button>
          </div>
          <div className="flex justify-between m-5 ">
            <label>Password Length</label>
            <input
              type="number"
              className=" w-14 bg-amber-50 text-black rounded"
              max={20}
              min={10}
              value={passwordlen}
              onChange={(e) => {
                let val = Number(e.target.value);
                if (val > 20) val = 20;
                if (val < 1) val = 1;
                setpasswordlen(val);
              }}
            />
          </div>

          <div className="flex justify-between m-5 ">
            <label>Including Uppercase</label>
            <input
              className="w-4 h-4"
              type="checkbox"
              checked={upperCase}
              onChange={() => setUpperCase(!upperCase)}
            />
          </div>
          <div className="flex justify-between m-5 ">
            <label>Including Lowercase</label>
            <input
              className="w-4 h-4"
              type="checkbox"
              checked={lowerCase}
              onChange={() => setLowerCase(!lowerCase)}
            />
          </div>
          <div className="flex justify-between m-5 ">
            <label>Including Symbols</label>
            <input
              className="w-4 h-4"
              type="checkbox"
              checked={symbols}
              onChange={() => setSymbols(!symbols)}
            />
          </div>
          <div className="flex justify-between m-5">
            <label>Including Numbers</label>
            <input
              className="w-4 h-4"
              type="checkbox"
              checked={numbers}
              onChange={() => setNumbers(!numbers)}
            />
          </div>
          <div className="flex justify-center">
            <button
              className=" bg-blue-600 px-6 py-2 text-center rounded cursor-pointer"
              onClick={createPassword}
            >
              Generate Password
            </button>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} theme="dark" />
    </>
  );
}

export default App;
