"use client";

import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import React, { useEffect, useState } from "react";

const Background = () => {
  const [screenWidth, setScreenWidth] = useState(0);
  const [screenHeight, setScreenHeight] = useState(0);

  useEffect(() => {
    setScreenWidth(window.innerWidth);
    setScreenHeight(window.innerHeight);

    const handleResize = () => {
      setScreenWidth(window.innerWidth);
      setScreenHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <FlickeringGrid
      className="absolute inset-0 z-0 size-full"
      squareSize={4}
      gridGap={6}
      color="#6B7280"
      maxOpacity={0.5}
      flickerChance={0.1}
      height={screenHeight}
      width={screenWidth}
    />
  );
};

export default Background;
