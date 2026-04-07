import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const Preloader = () => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    setIsLoaded(false);

    const loadedTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 500); 

    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 1100); 

    return () => {
      clearTimeout(loadedTimer);
      clearTimeout(removeTimer);
    };
  }, [pathname]);

  if (!isVisible) return null;

  return (
    <div id="preloader" className={`preloader ${isLoaded ? "loaded" : ""}`}>
      <div className="animation-preloader">
        <div className="spinner"></div>
        <div className="txt-loading">
          <span data-text-preloader="A" className="letters-loading">
            A
          </span>
          <span data-text-preloader="G" className="letters-loading">
            G
          </span>
          <span data-text-preloader="R" className="letters-loading">
            R
          </span>
          <span data-text-preloader="O" className="letters-loading">
            O
          </span>
          <span data-text-preloader="N" className="letters-loading">
            N
          </span>
        </div>
        <p className="text-center">Loading</p>
      </div>
      
      <div className="loader">
        <div className="row">
          <div className="col-3 loader-section section-left">
            <div className="bg"></div>
          </div>
          <div className="col-3 loader-section section-left">
            <div className="bg"></div>
          </div>
          <div className="col-3 loader-section section-right">
            <div className="bg"></div>
          </div>
          <div className="col-3 loader-section section-right">
            <div className="bg"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
