import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Countdown({ next }) {
  const [count, setCount] = useState(3);
  const [blast, setBlast] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) {
          return prev - 1;
        }

        clearInterval(timer);

        setTimeout(() => {
          setBlast(true);
        }, 1000);

        return 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (blast) {
      const nextTimer = setTimeout(() => {
        next();
      }, 4000);

      return () => clearTimeout(nextTimer);
    }
  }, [blast, next]);

  return (
    <div
      style={{
        height: "100vh",
        background: "#FCE4EC",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {!blast ? (
        <motion.h1
          key={count}
          initial={{
            scale: 0,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          exit={{
            scale: 0,
          }}
          style={{
            fontSize: "220px",
            color: "#FF1493",
            fontWeight: "bold",
          }}
        >
          {count}
        </motion.h1>
      ) : (
        <>
          {/* Floating Balloons */}
          {["🎈", "🎈", "🎈", "🎈", "🎈"].map(
            (item, index) => (
              <motion.div
                key={index}
                animate={{
                  y: [-20, -900],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
                style={{
                  position: "absolute",
                  left: `${10 + index * 18}%`,
                  bottom: "-100px",
                  fontSize: "70px",
                }}
              >
                {item}
              </motion.div>
            )
          )}

          {/* Sparkles */}
          {["✨", "💖", "🎀", "⭐", "✨"].map(
            (item, index) => (
              <motion.div
                key={index}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                style={{
                  position: "absolute",
                  left: `${15 + index * 15}%`,
                  top: `${20 + (index % 2) * 30}%`,
                  fontSize: "40px",
                }}
              >
                {item}
              </motion.div>
            )
          )}

          {/* Glow */}
          <div
            style={{
              position: "absolute",
              width: "700px",
              height: "700px",
              background:
                "rgba(255,105,180,0.15)",
              borderRadius: "50%",
              filter: "blur(120px)",
            }}
          />

          <motion.div
            initial={{
              scale: 0,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 1,
            }}
            style={{
              textAlign: "center",
              zIndex: 2,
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
                fontSize: "90px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              🎉 HAPPY BIRTHDAY 🎉
            </motion.h1>

            <h2
              style={{
                color: "#FF69B4",
                fontSize: "70px",
                marginBottom: "15px",
              }}
            >
              JASMINE 💖
            </h2>

            <h3
              style={{
                color: "#FF1493",
                fontSize: "42px",
              }}
            >
              Welcome to Your Surprise ❤️
            </h3>
          </motion.div>
        </>
      )}
    </div>
  );
}