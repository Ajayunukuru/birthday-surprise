import { useEffect } from "react";
import { motion } from "framer-motion";

import girlImage from "../assets/images/girl.jpg";

export default function BornPage({ next }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      next();
    }, 10000);

    return () => clearTimeout(timer);
  }, [next]);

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
      {["💖", "💕", "💗", "🎀", "✨"].map((item, index) => (
        <motion.div
          key={index}
          initial={{ y: 100, opacity: 0 }}
          animate={{
            y: -800,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: index * 1,
          }}
          style={{
            position: "absolute",
            left: `${10 + index * 20}%`,
            fontSize: "30px",
          }}
        >
          {item}
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          width: "90%",
          maxWidth: "900px",
          textAlign: "center",
        }}
      >
        {/* Floating Ribbon */}
        <motion.div
          animate={{
            y: [-10, 10, -10],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          style={{
            fontSize: "70px",
            marginBottom: "20px",
          }}
        >
          🎀
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            color: "#FF1493",
            fontSize: "52px",
            fontWeight: "bold",
            marginBottom: "35px",
            textShadow: "0 3px 10px rgba(255,105,180,0.25)",
          }}
        >
          This Cutie Was Born
          <br />
          21 Years Ago Today! 💖
        </motion.h1>

        {/* Birthday Girl Photo */}
        <motion.img
          src={girlImage}
          alt="Birthday Girl"
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 1,
            duration: 1,
          }}
          style={{
            width: "320px",
            height: "320px",
            objectFit: "cover",
            borderRadius: "50%",
            border: "8px solid white",
            display: "block",
            margin: "0 auto",
            boxShadow: `
              0 0 20px rgba(255,182,193,0.5),
              0 0 50px rgba(255,105,180,0.4)
            `,
          }}
        />

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            marginTop: "30px",
            color: "#FF69B4",
            fontSize: "24px",
            lineHeight: "1.8",
            fontWeight: "500",
          }}
        >
          A beautiful soul entered this world today ✨
          <br />
          And my life became brighter because of it ❤️
        </motion.p>

        {/* Loading Text */}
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
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          Loading next surprise... 🎂
        </motion.p>
      </motion.div>
    </div>
  );
}