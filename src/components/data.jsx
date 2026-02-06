import React, { useState, useEffect } from "react";

function Data({ datas, query, selectDiet, selectIntolerance }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(null);
  const [isInitial, setIsInitial] = useState(true);
  const [offSet, setOffset] = useState(0);

  const API_KEY = process.env.REACT_APP_SPOONACULAR_API_KEY;
  // console.log("API Key:", API_KEY);

  const fetchData = async (isInitial = true) => {
    if (isInitial) setIsInitial(true);
    setLoading(true);
    try {
      const currentOffset = isInitial ? 0 : offSet + 10;
      const intoleranceParams =
        selectIntolerance.length > 0 ? selectIntolerance.join(",") : "";
      const dietParams = selectDiet ? selectDiet : "";
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${query}&diet=${dietParams}&intolerances=${intoleranceParams}&number=10&offset=${currentOffset}&addRecipeNutrition=true&addRecipeInformation=true`,
      );
      const result = await response.json();

      if (isInitial) {
        setData(result.results || []);
      } else {
        setData((prev) => [...prev, ...(result.results || [])]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
      setIsInitial(false);
    }
  };

  useEffect(() => {
    fetchData(true);
  }, [query, selectDiet, selectIntolerance]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 100 >=
          document.documentElement.offsetHeight &&
        !loading
      ) {
        setOffset((prev) => prev + 10);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  useEffect(() => {
    if (offSet !== 0) {
      fetchData(false);
    }
  }, [offSet]);

  if (isInitial) {
    return (
      <div className="flex flex-col items-center justify-center p-10 space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-500 border-solid"></div>

        <h2 className="text-xl font-semibold text-gray-700 animate-pulse">
          Loading Recipes...
        </h2>
      </div>
    );
  }

  return (
    <div>
      {datas(data)}
      {loading && (
        <div className="flex justify-center items-center p-8 w-full">
          <div className="flex items-center gap-3 bg-[#40513B]/10 px-6 py-2 rounded-full">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-solid border-[#40513B] border-t-transparent"></div>

            <span className="text-[#40513B] font-medium tracking-wide">
              Loading more Recipes...
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Data;
