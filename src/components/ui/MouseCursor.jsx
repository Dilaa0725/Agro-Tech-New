import React, { useEffect } from 'react';

const Cursor = () => {
  useEffect(() => {
    const cursorInner = document.querySelector(".cursor-inner");
    const cursorOuter = document.querySelector(".cursor-outer");
    let n, i = 0, o = false;

    const handleMouseMove = (s) => {
      if (!o) {
        cursorOuter.style.transform = `translate(${s.clientX}px, ${s.clientY}px)`;
      }
      cursorInner.style.transform = `translate(${s.clientX}px, ${s.clientY}px)`;
      n = s.clientY;
      i = s.clientX;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const hoverElements = document.querySelectorAll("button, a, .cursor-pointer");
    
    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorInner.classList.add("cursor-hover");
        cursorOuter.classList.add("cursor-hover");
      });
      el.addEventListener("mouseleave", () => {
        cursorInner.classList.remove("cursor-hover");
        cursorOuter.classList.remove("cursor-hover");
      });
    });

    // Initial visibility
    cursorInner.style.visibility = "visible";
    cursorOuter.style.visibility = "visible";

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div className="mouseCursor cursor-outer"></div>
      <div className="mouseCursor cursor-inner"><span></span></div>
    </>
  );
};

export default Cursor;