"use client";
import React, { useState, useEffect } from "react";

const API_KEY = "k6dnEwnFODhJZQEzew813eX723Nl0voBWnP5NykB";

export default function NasaPictures() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`,
      );
      const result = await response.json();
      setData(result);
      console.log(result)
    };
    fetchData();
  }, []);

  return {result};
}
