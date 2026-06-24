import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loading75({ next }) {
  const [progress, setProgress] = useState(0);

  const messages = [
    "🎁 Wrapping your gifts...",
    "💖 Collecting memories...",
    "✨ Adding extra love...",
    "🎀 Preparing the final surprise..."
  ];

  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 75) return 75;
        return prev + 3;
      });
    }, 120);

    const messageTimer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2000);

    const nextTimer = setTimeout(() => {
      next();
    }, 4000);

    return () => {
      clearInterval(progressTimer);
      clearInterval(messageTimer);
      clearTimeout(nextTimer);
    };
  }, [next]);

  return (
    <div
      style={{
        height: "100vh",
        background: "#FCE4EC",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Floating Sparkles */}
      {["✨", "💖", "🎀", "⭐", "✨", "💖"].map(
        (item, index) => (
          <motion.div
            key={index}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: index * 0.3,
            }}
            style={{
              position: "absolute",
              left: `${10 + index * 15}%`,
              top: `${20 + (index % 2) * 30}%`,
              fontSize: "35px",
            }}
          >
            {item}
          </motion.div>
        )
      )}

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
          textAlign: "center",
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
            fontSize: "80px",
            marginBottom: "10px",
          }}
        >
          75%
        </motion.h1>

        <h2
          style={{
            color: "#FF69B4",
            fontSize: "34px",
            marginBottom: "25px",
          }}
        >
          Almost There... 💖
        </h2>

        {/* Progress Bar */}
        <div
          style={{
            width: "100%",
            height: "25px",
            background: "#FFF5F8",
            borderRadius: "50px",
            overflow: "hidden",
          }}
        >
          <motion.div
            animate={{
              width: `${progress}%`,
            }}
            style={{
              height: "100%",
              background:
                "linear-gradient(90deg,#FF69B4,#FF1493)",
              borderRadius: "50px",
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
            marginTop: "25px",
            color: "#FF1493",
            fontSize: "24px",
            fontWeight: "500",
          }}
        >
          {messages[messageIndex]}
        </motion.p>

        <motion.p
          animate={{
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          style={{
            marginTop: "20px",
            color: "#FF69B4",
            fontSize: "18px",
          }}
        >
          Your surprise is almost ready 🎂✨
        </motion.p>
      </motion.div>
    </div>
  );
}