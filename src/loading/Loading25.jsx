import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loading25({ next }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 25) {
          clearInterval(progressInterval);
          return 25;
        }
        return prev + 1;
      });
    }, 80);

    const timer = setTimeout(() => {
      next();
    }, 4500);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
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
      {/* Floating Hearts */}
      {["💖", "💕", "💗", "💝", "🎀"].map((item, index) => (
        <motion.div
          key={index}
          initial={{
            y: 100,
            opacity: 0,
          }}
          animate={{
            y: -800,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: index * 0.8,
          }}
          style={{
            position: "absolute",
            left: `${15 + index * 18}%`,
            fontSize: "30px",
          }}
        >
          {item}
        </motion.div>
      ))}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        style={{
          width: "550px",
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
            fontSize: "55px",
            marginBottom: "10px",
          }}
        >
          25%
        </motion.h1>

        <p
          style={{
            color: "#FF69B4",
            fontSize: "20px",
            marginBottom: "25px",
          }}
        >
          Loading your birthday surprise... 💖
        </p>

        {/* Progress Bar */}
        <div
          style={{
            width: "100%",
            height: "20px",
            background: "#FFF5F8",
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          <motion.div
            style={{
              height: "100%",
              background:
                "linear-gradient(90deg,#FF69B4,#FF1493)",
              borderRadius: "20px",
            }}
            animate={{
              width: `${progress}%`,
            }}
            transition={{
              duration: 0.2,
            }}
          />
        </div>

        <p
          style={{
            marginTop: "15px",
            color: "#FF1493",
            fontWeight: "bold",
          }}
        >
          {progress}% Complete ✨
        </p>

        <motion.div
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
          }}
        >
          Preparing something special for the birthday girl 🎀
        </motion.div>
      </motion.div>
    </div>
  );
}