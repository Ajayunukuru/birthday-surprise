import { motion } from "framer-motion";
import girlImage from "../assets/images/girl2.jpg";

export default function WelcomePage() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#FCE4EC",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "visible",
        padding: "40px",
      }}
    >
      {/* Floating Hearts */}
      {["💖", "💕", "🎀", "✨", "💗", "🌸"].map((item, index) => (
        <motion.div
          key={index}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.5,
          }}
          style={{
            position: "absolute",
            left: `${10 + index * 15}%`,
            top: `${15 + (index % 3) * 20}%`,
            fontSize: "35px",
          }}
        >
          {item}
        </motion.div>
      ))}

      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: "rgba(255,105,180,0.15)",
          filter: "blur(120px)",
        }}
      />

      <div
        style={{
          textAlign: "center",
          zIndex: 2,
          width: "100%",
          maxWidth: "1400px",
        }}
      >
        {/* Main Title */}
        <motion.h1
          initial={{
            opacity: 0,
            y: -50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          style={{
            color: "#FF1493",
            fontSize: "80px",
            marginBottom: "10px",
            fontWeight: "bold",
          }}
        >
          Happy Birthday ❤️
        </motion.h1>

        <motion.h2
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.5,
          }}
          style={{
            color: "#FF69B4",
            fontSize: "55px",
            marginBottom: "30px",
          }}
        >
          Jasmine ✨
        </motion.h2>

        {/* Image + Message Layout */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "80px",
            marginTop: "40px",
            flexWrap: "wrap",
          }}
        >
          {/* Image */}
          <motion.img
            src={girlImage}
            alt="Jasmine"
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.8,
              duration: 1,
            }}
            style={{
              width: "340px",
              height: "340px",
              objectFit: "cover",
              borderRadius: "50%",
              border: "8px solid white",
              boxShadow:
                "0 0 40px rgba(255,105,180,0.4)",
            }}
          />

          {/* Message */}
          <motion.div
            initial={{
              opacity: 0,
              x: 50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 1,
              duration: 1,
            }}
            style={{
              maxWidth: "650px",
              textAlign: "left",
            }}
          >
            <h3
              style={{
                color: "#FF1493",
                fontSize: "42px",
                marginBottom: "20px",
              }}
            >
              For The Birthday Girl ❤️
            </h3>

            <p
              style={{
                color: "#FF69B4",
                fontSize: "28px",
                lineHeight: "1.8",
                fontFamily: "'Georgia', serif",
              }}
            >
              Oyee Looseuuuu.... ❤️
              Happy Birthday raaaa 🎂✨
              Last time nikku proper ga wish cheyalekapoya... sorry 😌
              Kaani ee sari nenu okkadine kaadhu...
              Nuv entha special ani chupinchadaniki, andharitho kalisi wish cheddam anedhe naa plan. 💖
              Because one birthday wish isn't enough for someone who means this much. ✨
            </p>

            <p
              style={{
                color: "#FF69B4",
                fontSize: "34px",
                lineHeight: "1.8",
                fontFamily: "'Dancing Script', cursive",
                whiteSpace: "pre-line",
            }}
            >
              "Thank you for existing." ✨
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{
            y: [0, 15, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          style={{
            marginTop: "60px",
            color: "#FF1493",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          Scroll Down ↓
        </motion.div>
      </div>
    </section>
  );
}