import { useState, useCallback, useEffect } from "react";
const RefreshIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M20 4h-5v5M4 20h5v-5" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12a8 8 0 018-8h0a8 8 0 018 8v0a8 8 0 01-8 8h-0a8 8 0 01-8-8v0z" />
  </svg>
);
const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);
export default function App() {
  const [length, setLength] = useState(12);
  const [randomString, setRandomString] = useState("");
  const [copied, setCopied] = useState(false);
  const generateString = useCallback(() => {
    const currentLength = isNaN(length) || length < 1 ? 12 : length;
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let result = '';
    for (let i = 0; i < currentLength; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setRandomString(result);
  }, [length]);
  useEffect(() => {
    generateString();
  }, [generateString]);
  const handleCopy = () => {
    if (randomString) {
      navigator.clipboard.writeText(randomString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  return (
    <div className="bg-gradient-to-br from-indigo-900 to-black min-h-screen flex flex-col items-center justify-center font-sans text-white p-4">  
      <h1 className="text-2xl md:text-4xl font-light text-gray-400 mb-4">Your Secure Password</h1>
      <div 
        className="bg-black/20 p-6 rounded-lg w-full max-w-2xl text-center cursor-pointer mb-8 border border-white/10"
        onClick={handleCopy}
      >
        <p className="text-4xl md:text-6xl font-bold text-pink-400 break-words select-all tracking-wider">
          {randomString}
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 bg-black/20 p-6 rounded-lg border border-white/10">
        <div className="flex items-center space-x-3">
          <label htmlFor="length" className="text-lg text-gray-300">Length:</label>
          <input
            type="number"
            id="length"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-24 bg-indigo-900/50 text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 text-center text-lg"
            min="1"
            max="100"
          />
        </div>
        <button
          onClick={generateString}
          className="flex items-center justify-center w-full md:w-auto bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
        >
          <RefreshIcon />
          Generate
        </button>

        <div className="relative">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center w-full md:w-auto bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
          >
            <CopyIcon />
            Copy
          </button>
          {copied && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-green-500 text-white text-sm py-1 px-3 rounded-md transition-opacity duration-300">
              Copied!
            </div>
          )}
        </div>
      </div>

    </div>
  );
}