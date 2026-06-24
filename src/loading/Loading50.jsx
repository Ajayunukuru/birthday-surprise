import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loading50({ next }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 50) {
          clearInterval(interval);
          return 50;
        }
        return prev + 1;
      });
    }, 60);

    const timer = setTimeout(() => {
      next();
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [next]);

  const messages = [
    "💕 Collecting beautiful memories...",
    "💖 Gathering smiles...",
    "🎀 Preparing the cake...",
    "✨ Adding extra happiness..."
  ];

  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 1000);

    return () => clearInterval(msgTimer);
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        background: "#FCE4EC",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Floating Hearts */}
      {["💖", "💕", "💗", "💝", "🎀", "✨"].map((item, index) => (
        <motion.div
          key={index}
          initial={{
            y: 100,
            opacity: 0,
          }}
          animate={{
            y: -900,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: index * 0.7,
          }}
          style={{
            position: "absolute",
            left: `${10 + index * 15}%`,
            fontSize: "30px",
          }}
        >
          {item}
        </motion.div>
      ))}

      {/* Main Card */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        style={{
          width: "650px",
          background: "#FFD6E7",
          padding: "40px",
          borderRadius: "35px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(255,105,180,0.25)",
        }}
      >
        <motion.h1
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{
            color: "#FF1493",
            fontSize: "60px",
            marginBottom: "15px",
          }}
        >
          50%
        </motion.h1>

        <p
          style={{
            color: "#FF69B4",
            fontSize: "22px",
            marginBottom: "30px",
            fontWeight: "600",
          }}
        >
          Loading your birthday surprise... 💖
        </p>

        {/* Progress Bar */}
        <div
          style={{
            width: "100%",
            height: "24px",
            background: "#FFF5F8",
            borderRadius: "50px",
            overflow: "hidden",
            marginBottom: "20px",
          }}
        >
          <motion.div
            style={{
              height: "100%",
              background:
                "linear-gradient(90deg,#FF69B4,#FF1493)",
              borderRadius: "50px",
            }}
            animate={{
              width: `${progress}%`,
            }}
          />
        </div>

        <motion.p
          key={messageIndex}
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          style={{
            color: "#FF1493",
            fontSize: "20px",
            minHeight: "30px",
            fontWeight: "500",
          }}
        >
          {messages[messageIndex]}
        </motion.p>

        <motion.div
          animate={{
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          style={{
            marginTop: "25px",
            color: "#FF69B4",
            fontSize: "18px",
          }}
        >
          Almost halfway to your surprise 🎂✨
        </motion.div>
      </motion.div>
    </div>
  );
}