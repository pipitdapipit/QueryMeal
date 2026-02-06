import React, { useState } from "react";
import Data from "./data";

function Search() {
  const [search, setSearch] = useState("");
  const [nutritions, setNutritions] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [selectDiet, setselectDiet] = useState("");
  const [selectIntolerance, setSelectIntolerance] = useState("");

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setNutritions(null);
      setIsClosing(false);
    }, 150);
  };

  const applyDietFilter = (meal) => {
    if (selectIntolerance.includes(meal)) {
      setSelectIntolerance(selectIntolerance.filter((item) => item !== meal));
    } else {
      setSelectIntolerance([...selectIntolerance, meal]);
    }
  };

  const diets = [
    "Gluten Free",
    "Ketogenic",
    "Vegetarian",
    "Lacto-Vegetarian",
    "Ovo-Vegetarian",
    "Vegan",
    "Pescetarian",
    "Paleo",
    "Primal",
    "Low FODMAP",
    "Whole30",
  ];

  const intolerances = [
    "Dairy",
    "Egg",
    "Gluten",
    "Grain",
    "Peanut",
    "Seafood",
    "Sesame",
    "Shellfish",
    "Soy",
    "Sulfite",
    "Tree Nut",
    "Wheat",
  ];

  return (
    <div className="p-5 flex flex-col items-center">
      <input
        type="text"
        placeholder="Search for meals..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-[800px] 
              py-[15px] pr-[20px] pl-[50px] 
              rounded-[50px] 
              border-2 border-[#628141] 
              text-[16px] text-[#628141] 
              bg-transparent font-bold 
              outline-none 
              bg-[url('https://cdn-icons-png.flaticon.com/512/149/149852.png')] 
              bg-[length:20px] 
              bg-no-repeat 
              bg-[position:15px_center]"
      />

      <div className="w-full py-2 flex flex-col md:flex-row justify-center gap-14 items-start md:items-center mt-4 space-y-4 md:space-y-0">
        <div className="grid grid-cols-3 gap-4 w-full max-w-xl mx-12 mt-3">
          {diets.map((diet) => {
            const isSelected = selectDiet === diet;
            return (
              <button
                key={diet}
                onClick={() => setselectDiet(isSelected ? "" : diet)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isSelected
                    ? "bg-[#40513B] text-white"
                    : "bg-[#D8E983] text-gray-700 hover:bg-[#B8C76A]"
                }`}
              >
                {diet}
              </button>
            );
          })}
        </div>

        <div className="w-full md:max-w-md">
          <div className="bg-[#40513B] rounded-[2rem] p-6 shadow-xl text-white">
            <h3 className="text-center font-bold text-xl mb-1 border-b border-white/20 pb-2">
              Intolerances (Allergies)
            </h3>

            <div className="grid grid-cols-3 gap-x-8 gap-y-2">
              {intolerances.map((meal) => {
                const isSelected = selectIntolerance.includes(meal);
                return (
                  <button
                    key={meal}
                    onClick={() => applyDietFilter(meal)}
                    className="flex items-center gap-2 group text-left"
                  >
                    <span
                      className={`text-lg transition-transform ${isSelected ? "rotate-45 text-red-400" : "group-hover:scale-125"}`}
                    >
                      {isSelected ? "×" : "+"}
                    </span>
                    <span
                      className={`text-sm ${isSelected ? "font-bold" : "opacity-80"}`}
                    >
                      {meal}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <Data
        query={search}
        datas={(mealdata) => (
          <div className="grid grid-cols-5 gap-5 px-10 py-5">
            {mealdata.map((meal, index) => (
              <div
                key={meal.id}
                className={`bg-[#40513B] p-4 rounded-xl group hover:scale-105 transform transition-all duration-300 flex flex-col animate-card opacity-0`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  className="w-full border-r-4"
                  src={meal.image}
                  alt={meal.title}
                />
                <div className="text-lg font-bold text-white text-center">
                  {meal.title}
                </div>

                <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                  <div className="pt-4 border-t border-white/20 mt-2">
                    <button
                      onClick={() => {
                        setNutritions(meal);
                      }}
                      className="w-full bg-white text-[#40513B] py-2 rounded-md font-bold hover:bg-gray-200 transition-colors"
                    >
                      View Recipe
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        selectDiet={selectDiet}
        selectIntolerance={selectIntolerance}
      />
      {nutritions && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-6 bg-black/40 backdrop-blur-md transition-opacity duration-300">
          <div
            className={`relative bg-white p-10 rounded-3xl max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar ${isClosing ? "animate-pop-out" : "animate-pop-in"}`}
          >
            <h2 className="text-xl font-bold mb-4 text-center">
              {nutritions.title}
            </h2>
            <img
              src={nutritions.image}
              alt={nutritions.title}
              className="w-full h-49 object-cover rounded-md mb-4"
            />
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#40513B]">Description</h3>
              <div
                className="text-gray-600 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: nutritions.summary }}
              />
            </div>
            <div className="space-y-2 mt-4">
              <h3 className="text-lg font-bold text-[#40513B]">Recipe</h3>
              <p>
                {nutritions.nutrition?.ingredients?.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between p-2 bg-gray-50 rounded-lg"
                  >
                    <span className="capitalize bg-[#40513B] text-white px-2 py-1 rounded-md text-sm">
                      {item.name}
                    </span>
                    <span className="font-bold text-[#40513B]">
                      {item.amount} {item.unit}
                    </span>
                  </div>
                ))}
              </p>
            </div>
            <div className="space-y-2 mt-4 mb-6">
              <h3 className="text-lg font-bold text-[#40513B]">
                Nutrition Facts
              </h3>
              {nutritions.nutrition?.nutrients?.map((nutrient, index) => (
                <div
                  key={index}
                  className="flex justify-between p-2 bg-gray-50 rounded-lg"
                >
                  <span
                    className={`capitalize text-white px-2 py-1 rounded-md text-sm ${["Calories", "Fat", "Saturated Fat", "Carbohydrates", "Sugar", "Cholesterol", "Sodium"].includes(nutrient.name) ? "bg-red-600/80" : "bg-[#40513B]"}`}
                  >
                    {nutrient.name}
                  </span>
                  <span className="font-bold text-[#40513B]">
                    {nutrient.amount} {nutrient.unit}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={handleClose}
              className="w-full bg-[#40513B] text-white py-2 rounded-md font-bold hover:bg-[#30402B] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
