import React from "react";
import Navbar from "./components/navbar.jsx";
import Search from "./components/search.jsx";

function App() {
  return (
    <div className="bg-[#FFFDE1] min-h-[100vh]">
      <Navbar />
      <p className="p-[50px] text-[#628141] text-center text-[18px] max-w-[600px] mx-auto leading-[1.6]">
        <b>Eat Fresh, Live Better</b>. Our meal plan feature helps you track
        what you eat and discover new green-inspired dishes. From morning
        breakfast to evening dinner, we ensure every bite is a step toward a
        healthier you.
      </p>

      <Search />
    </div>
  );
}

export default App;
