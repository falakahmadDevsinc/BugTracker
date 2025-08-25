import React, { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { themes, type Theme } from "../constants/themes";

export const ThemeController = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  // Apply selected theme immediately
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn m-1">
        Theme
        <svg
          width="12px"
          height="12px"
          className="inline-block h-2 w-2 fill-current opacity-60 ml-1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2048 2048"
        >
          <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z"></path>
        </svg>
      </div>

      <ul
        tabIndex={0}
        className="dropdown-content bg-base-300 rounded-box z-10 w-52 h-60 overflow-y-auto flex-nowrap p-2 shadow-2xl"
      >
        {themes.map((t) => (
          <li key={t} className="mb-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="checkbox checkbox-primary"
                checked={theme === t}
                onChange={() => setTheme(t as Theme)}
              />
              <span className="capitalize">{t}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};
