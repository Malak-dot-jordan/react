import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-200 via-pink-100 to-blue-200">
      
      <div className="bg-white shadow-2xl rounded-2xl p-8 text-center w-80">
        
        <h1 className="text-3xl font-bold text-gray-700 mb-6">
          Counter App
        </h1>

        <p className="text-5xl font-extrabold text-blue-500 mb-6">
          {count}
        </p>

        <div className="flex justify-center gap-4">
          
          <button
            onClick={() => setCount(count + 1)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition"
          >
            +
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="bg-red-400 hover:bg-red-500 text-white px-5 py-2 rounded-lg transition"
          >
            -
          </button>

        </div>

        <button
          onClick={() => setCount(0)}
          className="mt-6 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition"
        >
          Reset
        </button>
<h1 className="text-red-500 text-4xl">TEST</h1>
      </div>
    </div>
    
  );
}

export default App;