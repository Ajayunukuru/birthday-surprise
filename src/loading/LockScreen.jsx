import { useState } from "react";
import { motion } from "framer-motion";

export default function LockScreen({ next }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [unlocking, setUnlocking] = useState(false);

  const correctPin = "2553";

  const handleUnlock = () => {
    if (pin === correctPin) {
      setError("");
      setUnlocking(true);

      setTimeout(() => {
        next();
      }, 2500);
    } else {
      setError("Oops! Wrong PIN 💔");
      setPin("");
    }
  };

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
      {/* Floating hearts */}
      <motion.div
        animate={{
          y: [-10, 10, -10],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        style={{
          position: "absolute",
          top: "15%",
          left: "15%",
          fontSize: "30px",
        }}
      >
        💖
      </motion.div>

      <motion.div
        animate={{
          y: [10, -10, 10],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        style={{
          position: "absolute",
          bottom: "15%",
          right: "15%",
          fontSize: "35px",
        }}
      >
        🎀
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
        }}
        style={{
          width: "420px",
          background: "#FFD6E7",
          borderRadius: "35px",
          padding: "40px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(255,105,180,0.25)",
        }}
      >
        {!unlocking ? (
          <>
            <motion.div
              animate={{
                rotate: [0, -8, 8, -8, 8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <div
                style={{
                  fontSize: "70px",
                  marginBottom: "10px",
                }}
              >
                🔒
              </div>
            </motion.div>

            <h1
              style={{
                color: "#FF1493",
                marginBottom: "10px",
                fontSize: "30px",
              }}
            >
              Birthday Vault 🎀
            </h1>

            <p
              style={{
                color: "#FF69B4",
                marginBottom: "25px",
                lineHeight: "1.6",
                fontSize: "16px",
              }}
            >
              A special birthday surprise is waiting for you 💖
              <br />
              Enter the secret PIN to continue.
            </p>

            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN"
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "15px",
                border: "2px solid #FFB6C1",
                background: "#FFF5F8",
                color: "#FF1493",
                fontSize: "18px",
                textAlign: "center",
                outline: "none",
              }}
            />

            {error && (
              <p
                style={{
                  color: "#FF3366",
                  marginTop: "12px",
                }}
              >
                {error}
              </p>
            )}

            <button
              onClick={handleUnlock}
              style={{
                marginTop: "20px",
                padding: "12px 35px",
                borderRadius: "15px",
                border: "none",
                cursor: "pointer",
                background:
                  "linear-gradient(135deg,#FF69B4,#FF1493)",
                color: "white",
                fontSize: "16px",
                fontWeight: "bold",
                boxShadow:
                  "0 5px 15px rgba(255,20,147,0.3)",
              }}
            >
              Unlock 💖
            </button>
          </>
        ) : (
          <>
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            >
              <div
                style={{
                  fontSize: "80px",
                }}
              >
                🔓
              </div>
            </motion.div>

            <h2
              style={{
                color: "#FF1493",
                marginTop: "10px",
              }}
            >
              Access Granted ✨
            </h2>

            <p
              style={{
                marginTop: "10px",
                color: "#FF69B4",
              }}
            >
              Opening your birthday surprise...
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
}