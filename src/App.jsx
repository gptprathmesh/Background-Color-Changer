import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")
  return (
    <div
      id="container"
      className="w-full h-screen duration-200 " style={{ backgroundColor: color }}>
      <div
        className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div
          className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-lg">
          <button
            onClick={() => setColor("black")}
            id="black"
            className="bg-black hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-lg transition-colors">Black</button>
          <button
            onClick={() => setColor("blue")}
            id="blue"
            className="bg-blue-500 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Blue</button>
          <button
            onClick={() => setColor("gray")}
            id="teal"
            className="bg-stone-500 hover:bg-stone-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Stone</button>
          <button
            onClick={() => setColor("yellow")}
            id="yellow"
            className="bg-yellow-500 hover:bg-yellow-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Yellow</button>
          <button
            onClick={() => setColor("green")}
            id="green"
            className="bg-green-500 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Green</button>
          <button
            onClick={() => setColor("orange")}
            id="orange"
            className="bg-orange-500 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Orange</button>
          <button
            onClick={() => setColor("pink")}
            id="pink"
            className="bg-pink-500 hover:bg-pink-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Pink</button>
          <button
            onClick={() => setColor("purple")}
            id="peach"
            className="bg-purple-500 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Peach</button>
          <button
            onClick={() => setColor("white")}
            id="peach"
            className="bg-white hover:bg-gray-100 text-black font-medium py-2 px-4 rounded-lg transition-colors border-2">White</button>
        </div>
      </div>
    </div>
  )
}

export default App
