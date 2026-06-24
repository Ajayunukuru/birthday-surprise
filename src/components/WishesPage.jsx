import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { friends } from "../data/friends";

export default function WishesPage() {
  const [selectedFriend, setSelectedFriend] = useState(null);
  const audioRef = useRef(null);

  const openFriend = (friend) => {
    setSelectedFriend(friend);
  };

  const closeModal = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setSelectedFriend(null);
  };

  const nextFriend = () => {
    const currentIndex = friends.findIndex(
      (f) => f.id === selectedFriend.id
    );

    const nextIndex = (currentIndex + 1) % friends.length;

    if (audioRef.current) {
      audioRef.current.pause();
    }

    setSelectedFriend(friends[nextIndex]);
  };

  const prevFriend = () => {
    const currentIndex = friends.findIndex(
      (f) => f.id === selectedFriend.id
    );

    const prevIndex =
      (currentIndex - 1 + friends.length) %
      friends.length;

    if (audioRef.current) {
      audioRef.current.pause();
    }

    setSelectedFriend(friends[prevIndex]);
 };
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#FFEAF3",
        padding: "80px 50px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Floating Hearts */}
      {["💖", "💕", "🎀", "✨", "🌸"].map(
        (item, index) => (
          <motion.div
            key={index}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: index * 0.4,
            }}
            style={{
              position: "absolute",
              left: `${10 + index * 18}%`,
              top: `${10 + index * 12}%`,
              fontSize: "35px",
            }}
          >
            {item}
          </motion.div>
        )
      )}

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <h1
          style={{
            color: "#FF1493",
            fontSize: "70px",
            marginBottom: "15px",
          }}
        >
          Birthday Wishes ❤️
        </h1>

        <p
          style={{
            color: "#FF69B4",
            fontSize: "34px",
            fontFamily:
              "'Dancing Script', cursive",
          }}
        >
          14 People.
          <br />
          14 Wishes.
          <br />
          1 Very Special Birthday Girl ❤️
        </p>

        <p
          style={{
            color: "#FF1493",
            marginTop: "25px",
            fontSize: "22px",
          }}
        >
          Click on any friend and hear
          their birthday wish 🎙️✨
        </p>
      </div>

      {/* Friend Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "30px",
          maxWidth: "1400px",
          margin: "auto",
        }}
      >
        {friends.map((friend) => (
          <motion.div
            key={friend.id}
            whileHover={{
              scale: 1.05,
              y: -10,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={() => openFriend(friend)}
            style={{
              background: "#FFD6E7",
              borderRadius: "25px",
              padding: "20px",
              cursor: "pointer",
              textAlign: "center",
              boxShadow:
                "0 10px 25px rgba(255,105,180,0.15)",
            }}
          >
            <img
              src={friend.image}
              alt={friend.name}
              style={{
                width: "140px",
                height: "140px",
                objectFit: "cover",
                borderRadius: "50%",
                border:
                  "5px solid white",
                marginBottom: "15px",
              }}
            />

            <h2
              style={{
                color: "#FF1493",
              }}
            >
              {friend.name}
            </h2>

            <p
              style={{
                color: "#FF69B4",
              }}
            >
              🎙️ Tap to Play Wish
            </p>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedFriend && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background:
                "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
            }}
          >
            <motion.div
              initial={{
                scale: 0.8,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.8,
                opacity: 0,
              }}
              style={{
                background: "#FFF0F6",
                padding: "40px",
                borderRadius: "30px",
                textAlign: "center",
                width: "500px",
                maxWidth: "90%",
              }}
            >
              <h2
                style={{
                  color: "#FF1493",
                  marginBottom: "15px",
                }}
              >
                Birthday Wish ❤️
              </h2>

              <h1
                style={{
                  color: "#FF69B4",
                  marginBottom: "20px",
                }}
              >
                {selectedFriend.name}
              </h1>

              <img
                src={selectedFriend.image}
                alt={selectedFriend.name}
                style={{
                  width: "180px",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "50%",
                  border:
                    "6px solid white",
                  marginBottom: "20px",
                }}
              />

              <audio
                key={selectedFriend.id}
                ref={audioRef}
                controls
                autoPlay
                style={{
                    width: "100%",
                }}
                >
                <source
                    src={selectedFriend.audio}
                    type="audio/mpeg"
                />
              </audio>

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  marginTop: "30px",
                }}
              >
                <button
                  onClick={prevFriend}
                  style={{
                    padding:
                      "10px 20px",
                    border: "none",
                    borderRadius:
                      "12px",
                    background:
                      "#FFB6D5",
                    cursor: "pointer",
                  }}
                >
                  ← Previous
                </button>

                <button
                  onClick={closeModal}
                  style={{
                    padding:
                      "10px 20px",
                    border: "none",
                    borderRadius:
                      "12px",
                    background:
                      "#FF69B4",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Close
                </button>

                <button
                  onClick={nextFriend}
                  style={{
                    padding:
                      "10px 20px",
                    border: "none",
                    borderRadius:
                      "12px",
                    background:
                      "#FFB6D5",
                    cursor: "pointer",
                  }}
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}