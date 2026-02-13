import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [emojiState, setEmojiState] = useState<"happy" | "veryHappy" | "angry">(
    "happy",
  );

  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);

  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Floating hearts
  useEffect(() => {
    const heartsContainer = document.querySelector(".hearts-background");
    if (!heartsContainer) return;

    const createHeart = () => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.textContent = "💕";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.animationDuration = Math.random() * 3 + 5 + "s";
      heart.style.fontSize = Math.random() * 20 + 15 + "px";

      heartsContainer.appendChild(heart);
      setTimeout(() => heart.remove(), 8000);
    };

    const interval = setInterval(createHeart, 300);
    return () => clearInterval(interval);
  }, []);

  const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(value, max));

  const moveNoButton = () => {
    if (!noButtonRef.current || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const buttonRect = noButtonRef.current.getBoundingClientRect();

    const padding = 20;

    const maxX = containerRect.width / 2 - buttonRect.width / 2 - padding;
    const maxY = containerRect.height / 2 - buttonRect.height / 2 - padding;

    const randomX = (Math.random() - 0.5) * 2 * maxX;
    const randomY = (Math.random() - 0.5) * 2 * maxY;

    setNoButtonPosition({
      x: clamp(randomX, -maxX, maxX),
      y: clamp(randomY, -maxY, maxY),
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (accepted) return;
    if (!noButtonRef.current) return;

    const noRect = noButtonRef.current.getBoundingClientRect();
    const yesButton = document.querySelector(".btn-yes");
    if (!yesButton) return;

    const yesRect = yesButton.getBoundingClientRect();

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const noCenterX = noRect.left + noRect.width / 2;
    const noCenterY = noRect.top + noRect.height / 2;

    const yesCenterX = yesRect.left + yesRect.width / 2;
    const yesCenterY = yesRect.top + yesRect.height / 2;

    const distanceToNo = Math.hypot(mouseX - noCenterX, mouseY - noCenterY);
    const distanceToYes = Math.hypot(mouseX - yesCenterX, mouseY - yesCenterY);

    const triggerRadius = 130;

    if (distanceToNo < triggerRadius) {
      setEmojiState("angry");
      moveNoButton();
    } else if (distanceToYes < triggerRadius) {
      setEmojiState("veryHappy");
    } else {
      setEmojiState("happy");
    }
  };

  const handleYesClick = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="app">
        <div className="hearts-background"></div>

        <div className="valentine-container">
          <div className="success-message">
            <div className="success-emoji">💖✨</div>
            <h1>Yay! 🎉</h1>
            <p>I knew you'd say yes! </p>
            <p>I love you betu❤️</p>
          </div>
        </div>

        <button
          onClick={() => {
            setAccepted(false);
            setNoButtonPosition({ x: 0, y: 0 });
          }}
          style={{
            padding: "12px 30px",
            fontSize: "1rem",
            fontWeight: "600",
            background: "linear-gradient(135deg, #ff4d88, #ff0033)",
            color: "white",
            borderRadius: "50px",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 10px 30px rgba(255, 0, 102, 0.3)",
            transition: "all 0.3s ease",
            position: "relative",
            overflow: "hidden",
          }}
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="app" onMouseMove={handleMouseMove}>
      <div className="hearts-background"></div>

      <div className="valentine-container" ref={containerRef}>
        <div className="emoji-container">
          <div className={`emoji ${emojiState}`}>
            {emojiState === "happy"
              ? "😊"
              : emojiState === "veryHappy"
                ? "😍"
                : "😠"}
          </div>
        </div>

        <h1>Hi Shona</h1>
        <h1>Will You Be My Valentine?</h1>

        <p>Choose wisely... 💕</p>

        <div className="buttons-container">
          <button className="btn-yes" onClick={handleYesClick}>
            Yes 💖
          </button>

          <button
            ref={noButtonRef}
            className="btn-no"
            style={{
              transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
              transition: "transform 0.25s ease-out",
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
