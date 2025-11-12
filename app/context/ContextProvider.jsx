"use client";
import React, { createContext, useState } from "react";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recentPrompts, setRecentPrompts] = useState("");
  const [displayResult, setDisplayResult] = useState(false);

  const [prevPrompts, setPrevPrompts] = useState([]);

  const toggle = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const submit = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setDisplayResult(true);
    setRecentPrompts(input);

    setPrevPrompts((prev) => [...prev, { type: "user", text: input }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: input }),
      });

      if (!res.ok) throw new Error(`API error: ${res.status}`);

      const data = await res.json();
      const response = data.response || data.text || "No response";

      const boldResponse = response.split("**");
      let formatted = "";
      for (let i = 0; i < boldResponse.length; i++) {
        formatted += i % 2 ? `<b>${boldResponse[i]}</b>` : boldResponse[i];
      }
      const withBreaks = formatted.replace(/\n/g, "<br/>");

      setPrevPrompts((prev) => [...prev, { type: "ai", text: withBreaks }]);

    } catch (err) {
      console.error(err);
      setPrevPrompts((prev) => [...prev, { type: "ai", text: "⚠️ Failed to fetch response." }]);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  return (
    <Context.Provider
      value={{
        theme,
        toggle,
        submit,
        input,
        setInput,
        loading,
        displayResult,
        recentPrompts,
        setRecentPrompts,
        prevPrompts,
        setPrevPrompts,
        setDisplayResult,
      }}
    >
      <div className={theme}>{children}</div>
    </Context.Provider>
  );
};

export default ContextProvider;
