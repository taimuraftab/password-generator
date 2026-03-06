import { useState, useCallback, useEffect, useRef } from "react";
import { toast } from "react-toastify";

function App() {
  const [length, setLength] = useState(10);
  const [numAllowed, setNumAllowed] = useState(false);
  const [chrAllowed, setCharAllowed] = useState(false);
  const [pswd, setPswd] = useState("");
  const inptRef = useRef(null);

  const pswdGen = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) str += "0123456789";
    if (chrAllowed) str += "~!@#$%^&*()_-+={[}}|:;,'<>.?";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPswd(pass);
  }, [length, numAllowed, chrAllowed]);

  useEffect(() => {
    pswdGen();
  }, [length, numAllowed, chrAllowed]);

  const copyToClipboard = useCallback(async () => {
    try {
      await window.navigator.clipboard.writeText(pswd);
      inptRef.current.select();
      toast.success("Password copied!", {
        toastId: "success1",
        autoClose: 2000,
        theme: "dark",
      });
    } catch (error) {
      toast.error("Something went wrong!", {
        toastId: "error1",
        autoClose: 2000,
        theme: "dark",
      });
    }
  }, [pswd]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-zinc-900 via-black to-zinc-800 px-4">
      <div className="w-full max-w-xl bg-zinc-900/80 backdrop-blur-lg border border-zinc-700 rounded-2xl shadow-xl p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-6 sm:mb-8">
          Password Generator
        </h1>
        <div className="flex flex-col sm:flex-row overflow-hidden rounded-xl mb-6 border border-zinc-700">
          <input
            type="text"
            value={pswd}
            placeholder="Password"
            readOnly
            ref={inptRef}
            className="flex-1 px-4 py-3 text-base sm:text-lg bg-zinc-800 text-white outline-none"
          />

          <button
            onClick={copyToClipboard}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
          >
            Copy
          </button>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-white text-sm sm:text-base mb-2">
              <span>Password Length</span>
              <span className="font-semibold text-blue-400">{length}</span>
            </div>

            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full cursor-pointer accent-blue-500"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-white text-sm sm:text-base">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={numAllowed}
                onChange={() => setNumAllowed((prev) => !prev)}
                className="accent-blue-500"
              />
              Include Numbers
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={chrAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
                className="accent-blue-500"
              />
              Include Symbols
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
