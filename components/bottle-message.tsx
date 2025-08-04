"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, Waves, Star } from "lucide-react"

export default function BottleMsg() {
  const [isOpened, setIsOpened] = useState(false)
  const [isMessageOut, setIsMessageOut] = useState(false)

  const handleBottleClick = () => {
    if (!isOpened) {
      setIsOpened(true)
      setTimeout(() => setIsMessageOut(true), 800)
    } else {
      setIsMessageOut(false)
      setTimeout(() => setIsOpened(false), 500)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-blue-100 to-cyan-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating bubbles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-white bg-opacity-30 rounded-full animate-float-bubble"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}

        {/* Gentle waves */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyan-200 to-transparent opacity-50">
          <Waves className="absolute bottom-4 left-4 w-8 h-8 text-cyan-400 animate-pulse" />
          <Waves
            className="absolute bottom-6 right-8 w-6 h-6 text-cyan-300 animate-pulse"
            style={{ animationDelay: "1s" }}
          />
        </div>
      </div>

      <div className="relative z-10">
        {/* Message Bottle Container */}
        <div className="relative cursor-pointer" onClick={handleBottleClick}>
          {/* Bottle */}
          <div className={`relative transition-all duration-500 ${isOpened ? "animate-pulse" : ""}`}>
            {/* Bottle Body */}
            <div className="w-32 h-48 bg-gradient-to-b from-emerald-100 via-teal-50 to-cyan-100 rounded-b-full border-4 border-teal-200 shadow-2xl relative overflow-hidden">
              {/* Glass shine effect */}
              <div className="absolute top-4 left-4 w-6 h-20 bg-white bg-opacity-40 rounded-full blur-sm"></div>

              {/* Bottle neck */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-8 h-12 bg-gradient-to-b from-teal-100 to-emerald-100 border-2 border-teal-200 rounded-t-lg"></div>

              {/* Cork */}
              <div
                className={`absolute -top-12 left-1/2 transform -translate-x-1/2 w-10 h-6 bg-gradient-to-b from-amber-200 to-amber-300 border-2 border-amber-400 rounded-t-lg transition-all duration-500 ${isOpened ? "translate-y-2 rotate-12" : ""}`}
              >
                <div className="absolute inset-1 bg-amber-100 rounded-t-md opacity-50"></div>
              </div>

              {/* Message scroll inside bottle */}
              <div
                className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 transition-all duration-800 ${isMessageOut ? "translate-y-[-200px] scale-150" : "translate-y-0 scale-100"}`}
              >
                <div className="w-20 h-24 bg-gradient-to-b from-amber-50 to-yellow-50 rounded-sm border border-amber-200 shadow-lg relative">
                  {/* Scroll texture */}
                  <div className="absolute inset-1 border border-amber-300 rounded opacity-30"></div>
                  <div className="absolute top-2 left-2 right-2 h-0.5 bg-amber-300 opacity-40"></div>
                  <div className="absolute top-4 left-2 right-2 h-0.5 bg-amber-300 opacity-40"></div>

                  {/* Red ribbon */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-2 bg-red-400 shadow-sm"></div>
                </div>
              </div>

              {/* Water effect inside bottle */}
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-cyan-200 to-transparent opacity-60 rounded-b-full"></div>
            </div>

            {/* Bottle glow effect when opened */}
            {isOpened && (
              <div className="absolute inset-0 bg-gradient-to-b from-yellow-200 to-transparent opacity-30 rounded-b-full animate-pulse"></div>
            )}
          </div>

          {/* Click indicator */}
          <div
            className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${isOpened ? "opacity-0" : "opacity-100"}`}
          >
            <p className="text-sm text-cyan-600 animate-bounce text-center">Click the bottle! 🍾</p>
          </div>
        </div>

        {/* Expanded Message */}
        {isMessageOut && (
          <div className="absolute top-[-120px] left-1/2 transform -translate-x-1/2 w-80 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg shadow-2xl border-2 border-amber-200 p-6 animate-fade-in z-20">
            {/* Decorative header */}
            <div className="text-center mb-4">
              <div className="flex justify-center items-center mb-3">
                <Star className="w-5 h-5 text-amber-400 fill-current" />
                <Heart className="w-6 h-6 text-rose-400 fill-current mx-2" />
                <Star className="w-5 h-5 text-amber-400 fill-current" />
              </div>
              <h2 className="text-xl font-serif text-rose-600 mb-2">Message from the Sea</h2>
            </div>

            {/* Message content */}
            <div className="space-y-4 text-gray-700">
              <p className="text-center font-serif text-lg leading-relaxed">
                &ldquo;Hi teacher Leona. I hope this message finds you well... I wanted to reach out and ask...&rdquo;
              </p>

              <div className="bg-rose-50 rounded-lg p-4 border border-rose-200">
                <h3 className="text-center text-rose-600 font-medium mb-3">Are You Still Available?</h3>
                <p className="text-sm text-center mb-3 text-gray-600">
                  I know I&apos;ve been talking to you quite a bit lately, and I&apos;m sorry if I&apos;ve been overwhelming you with
                  messages.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-pink-500">🎨</span>
                    <span>Go to fine arts this weekend</span>
                  </div>
                </div>
              </div>

              <p className="text-center italic text-rose-600 font-serif text-sm">
                &ldquo;I understand if you need some space, but I&apos;d love to spend time with you if you&apos;re still interested.&rdquo;
              </p>

              <div className="text-center pt-2">
                <p className="text-sm font-serif text-rose-600">
                  Hoping for your understanding,
                  <br />
                  <span className="text-base font-medium">Someone who cares about you 💕</span>
                </p>
              </div>
            </div>

            {/* Decorative corners */}
            <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-amber-300"></div>
            <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-amber-300"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-amber-300"></div>
            <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-amber-300"></div>
          </div>
        )}

        {/* Control Button */}
        <div className="flex justify-center mt-16">
          <Button
            onClick={(e) => {
              e.stopPropagation()
              handleBottleClick()
            }}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Waves className="w-4 h-4 mr-2" />
            {isMessageOut ? "Put Message Back" : isOpened ? "Pull Out Message" : "Open Bottle"}
          </Button>
        </div>

        {/* Magical sparkles when message appears */}
        {isMessageOut && (
          <div className="absolute top-[-180px] left-1/2 transform -translate-x-1/2">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-sparkle"
                style={{
                  left: `${(i - 5) * 30}px`,
                  top: `${Math.random() * 40}px`,
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: "2s",
                }}
              >
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float-bubble {
          0%, 100% { 
            transform: translateY(100vh) scale(0);
            opacity: 0;
          }
          10% { 
            opacity: 1;
            transform: scale(1);
          }
          90% { 
            opacity: 1;
          }
        }
        
        @keyframes fade-in {
          0% { 
            opacity: 0;
            transform: translateX(-50%) scale(0.8);
          }
          100% { 
            opacity: 1;
            transform: translateX(-50%) scale(1);
          }
        }
        
        @keyframes sparkle {
          0%, 100% { 
            opacity: 0;
            transform: scale(0) rotate(0deg);
          }
          50% { 
            opacity: 1;
            transform: scale(1) rotate(180deg);
          }
        }
        
        .animate-float-bubble {
          animation: float-bubble linear infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
