"use client";
import React, { useContext, useRef, useEffect } from "react";
import { CircleUserRound, Compass, Lightbulb, Youtube, Code, SendHorizontal } from "lucide-react";
import { Context } from "@/app/context/ContextProvider";

const GeminiBody = () => {
  const { prevPrompts, submit, loading, input, setInput } = useContext(Context);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [prevPrompts, loading]);

  return (
    <div className="flex-1 min-h-screen pb-32 relative bg-bgPrimaryColor text-gray-200">
      <header className="flex items-center justify-between p-6 text-lg font-semibold text-gray-400">
        <p className="text-xl font-bold text-white">Gemini</p>
        <CircleUserRound size={40} className="text-gray-400" />
      </header>

      <main className="max-w-4xl mx-auto px-5">
        {prevPrompts.length === 0 && (
          <>
            <section className="my-12 text-center">
              <h1 className="text-5xl font-bold mb-3">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  Hello, Sara Zafar
                </span>
              </h1>
              <p className="text-gray-300 text-lg">How can I help you today?</p>
            </section>

            <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { text: "Suggest beautiful places to see on an upcoming road trip", icon: <Compass /> },
                { text: "What's the reaction to and impact of autonomous vehicles", icon: <Lightbulb /> },
                { text: "Come up with a recipe for an upcoming event", icon: <Youtube /> },
                { text: "Evaluate and rank common camera categories", icon: <Code /> },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative h-48 p-5 bg-bgSecondaryColor rounded-xl cursor-pointer hover:shadow-xl"
                  onClick={() => setInput(item.text)}
                >
                  <p className="text-gray-300 font-medium">{item.text}</p>
                  <div className="absolute bottom-4 right-4 p-2 bg-bgPrimaryColor text-gray-200 rounded-full">{item.icon}</div>
                </div>
              ))}
            </section>
          </>
        )}

        <section className="space-y-6 mb-6">
          {prevPrompts.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex items-start gap-3 max-w-[70%] p-4 rounded-xl ${msg.type === "user" ? "bg-purple-500 text-white" : "bg-bgSecondaryColor text-gray-300"}`}>
                {msg.type === "ai" && <img src="/gemini.png.png" alt="gemini" className="w-8 h-8 mt-1" />}
                <p dangerouslySetInnerHTML={{ __html: msg.text }} />
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-start gap-3 max-w-[70%] p-4 rounded-xl bg-bgSecondaryColor text-gray-400 animate-pulse">
                <img src="/gemini.png.png" alt="gemini" className="w-8 h-8 mt-1" />
                Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef}></div>
        </section>
      </main>

      <footer className="absolute bottom-0 w-full max-w-4xl mx-auto px-5 pb-6">
        <form onSubmit={submit}>
          <div className="flex items-center gap-3 bg-bgSecondaryColor py-2 px-4 sm:px-5  rounded-full shadow-md w-full max-w-full sm:max-w-lg mx-auto">
            <input
              type="text"
              placeholder="Enter a prompt here"
              value={input || ""}
              onChange={(e) => setInput(e.target.value || "")}
              disabled={loading}
              className="flex-1 bg-transparent border-none outline-none text-gray-200 placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center p-2 rounded-full bg-purple-500 hover:bg-purple-600"
            >
              <SendHorizontal size={20} className="text-white" />
            </button>
          </div>
        </form>
        <p className="text-gray-500 text-sm text-center mt-3">
          Gemini may display inaccurate info. Double-check responses. Privacy applies.
        </p>
      </footer>
    </div>
  );
};

export default GeminiBody;
