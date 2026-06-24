import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSwipeable } from "react-swipeable";

import dog1 from "../assets/images/dog.png";
import dog2 from "../assets/images/dog2.png";

import cat1 from "../assets/images/cat.png";
import cat2 from "../assets/images/cat2.png";

import cake from "../assets/images/cake.png";

export default function CakeCutting({ next }) {
  const [cut, setCut] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const handlers = useSwipeable({
    onSwiped: () => {
      if (!cut) setCut(true);
    },
    trackMouse: true,
    preventScrollOnSwipe: true,
  });

  useEffect(() => {
    if (cut) {
      const revealTimer = setTimeout(() => {
        setShowMessage(true);
      }, 2000);

      const nextTimer = setTimeout(() => {
        next();
      }, 10000);

      return () => {
        clearTimeout(revealTimer);
        clearTimeout(nextTimer);
      };
    }
  }, [cut, next]);

  return (
    <div
      {...handlers}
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
      {/* Celebration Sparkles */}
      {cut &&
        ["✨", "💖", "🎀", "⭐", "✨", "💖", "✨", "🎀"].map(
          (item, index) => (
            <motion.div
              key={index}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.4, 1, 0.4],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.2,
              }}
              style={{
                position: "absolute",
                top: `${15 + (index % 4) * 15}%`,
                left: `${10 + index * 10}%`,
                fontSize: "35px",
              }}
            >
              {item}
            </motion.div>
          )
        )}

      {!cut ? (
        <div style={{ textAlign: "center" }}>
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
              fontSize: "48px",
              marginBottom: "40px",
              fontWeight: "bold",
            }}
          >
            Swipe anywhere
            <br />
            to cut the cake! 🎂
          </motion.h1>

          {/* Dogs */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "25px",
              marginBottom: "20px",
            }}
          >
            {[dog1, dog2, dog1].map((img, i) => (
              <motion.img
                key={i}
                src={img}
                alt="dog"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, -5, 5, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                style={{
                  width: "120px",
                }}
              />
            ))}
          </div>

          {/* Cake */}
          <motion.img
            src={cake}
            alt="cake"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={{
              width: "280px",
              display: "block",
              margin: "0 auto",
            }}
          />

          {/* Cats */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "25px",
              marginTop: "20px",
            }}
          >
            {[cat1, cat2, cat1].map((img, i) => (
              <motion.img
                key={i}
                src={img}
                alt="cat"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                style={{
                  width: "120px",
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            width: "90%",
            maxWidth: "1000px",
          }}
        >
          {/* Cake Split */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "40px",
              marginBottom: "40px",
            }}
          >
            <motion.img
              src={cake}
              alt="left"
              initial={{ x: 0 }}
              animate={{
                x: -120,
                rotate: -15,
              }}
              transition={{
                duration: 1.5,
              }}
              style={{
                width: "150px",
                clipPath:
                  "polygon(0 0,50% 0,50% 100%,0 100%)",
              }}
            />

            <motion.img
              src={cake}
              alt="right"
              initial={{ x: 0 }}
              animate={{
                x: 120,
                rotate: 15,
              }}
              transition={{
                duration: 1.5,
              }}
              style={{
                width: "150px",
                clipPath:
                  "polygon(50% 0,100% 0,100% 100%,50% 100%)",
              }}
            />
          </div>

          {showMessage && (
            <>
              {/* Cheering Dogs */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "20px",
                  marginBottom: "20px",
                }}
              >
                {[dog1, dog2, dog1].map((img, i) => (
                  <motion.img
                    key={i}
                    src={img}
                    alt="dog"
                    animate={{
                      y: [0, -20, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    style={{
                      width: "90px",
                    }}
                  />
                ))}
              </div>

              <motion.h1
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{
                  color: "#FF1493",
                  fontSize: "72px",
                  fontWeight: "bold",
                }}
              >
                HAPPY BIRTHDAY
              </motion.h1>

              <motion.h2
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                style={{
                  color: "#FF69B4",
                  fontSize: "60px",
                  marginTop: "10px",
                }}
              >
              </motion.h2>

              <h3
                style={{
                  color: "#FF1493",
                  fontSize: "36px",
                  marginTop: "15px",
                }}
              >
                21 TODAY 
              </h3>

              <p
                style={{
                  marginTop: "25px",
                  color: "#FF69B4",
                  fontSize: "24px",
                  lineHeight: "1.8",
                }}
              >
            
                Thank you for every smile,
                <br />
                and every beautiful moment ❤️
              </p>

              {/* Cheering Cats */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "20px",
                  marginTop: "25px",
                }}
              >
                {[cat1, cat2, cat1].map((img, i) => (
                  <motion.img
                    key={i}
                    src={img}
                    alt="cat"
                    animate={{
                      y: [0, -20, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    style={{
                      width: "90px",
                    }}
                  />
                ))}
              </div>

              <motion.p
                animate={{
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
                style={{
                  marginTop: "30px",
                  color: "#FF1493",
                  fontSize: "22px",
                  fontWeight: "bold",
                }}
              >
                Preparing the next surprise... 🎀
              </motion.p>
            </>
          )}
        </div>
      )}
    </div>
  );
}