
import { useState } from "react";

const gifts = [
  {
    name: "Bouquet",
    icon: "💐"
  },
  {
    name: "Teddy",
    icon: "🧸"
  },
  {
    name: "Chocolates",
    icon: "🍫"
  },
  {
    name: "Candle",
    icon: "🕯️"
  },
  {
    name: "Gift Box",
    icon: "🎁"
  }
];

const ribbons = [
  "#164b35",
  "#e99ba5",
  "#f0d8b5",
  "#dba13e"
];

function Personalization({ addToCart }) {
  const [selectedGift, setSelectedGift] = useState("Bouquet");
  const [selectedRibbon, setSelectedRibbon] = useState(ribbons[0]);
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(false);

  const handleAddGift = () => {
    addToCart(`Personalized ${selectedGift}`, 1);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 3000);
  };

  return (
    <section
      id="personalize"
      className="personalization-section"
    >

      {/* LEFT IMAGE */}

      <div className="personalization-image">

        <img
          src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=90"
          alt="Beautiful pink flower bouquet"
        />

        <div className="personalization-image-text">
          <span>✦</span>
          Made with Love, Wrapped with Care
        </div>

      </div>

      {/* RIGHT CONTENT */}

      <div className="personalization-content">

        <span className="personalization-eyebrow">
          YOUR THOUGHTFUL TOUCH
        </span>

        <h2>
          Make It <em>Personal</em>
        </h2>

        <p className="personalization-description">
          Create a one-of-a-kind gift that truly
          speaks from the heart.
        </p>

        {/* GIFT SELECTION */}

        <div className="custom-step">

          <h3>1. Choose a Gift</h3>

          <div className="gift-selection">

            {gifts.map((gift) => (

              <button
                key={gift.name}
                className={
                  selectedGift === gift.name
                    ? "gift-option selected"
                    : "gift-option"
                }
                onClick={() => {
                  setSelectedGift(gift.name);
                  setAdded(false);
                }}
              >

                <span>{gift.icon}</span>

                <small>{gift.name}</small>

              </button>

            ))}

          </div>

        </div>

        {/* RIBBON SELECTION */}

        <div className="personalization-options">

          <div className="custom-step">

            <h3>2. Add a Ribbon</h3>

            <div className="ribbon-selection">

              {ribbons.map((color) => (

                <button
                  key={color}
                  className={
                    selectedRibbon === color
                      ? "ribbon-option active-ribbon"
                      : "ribbon-option"
                  }
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    setSelectedRibbon(color);
                    setAdded(false);
                  }}
                  aria-label={`Select ribbon ${color}`}
                />

              ))}

            </div>

          </div>

          {/* MESSAGE */}

          <div className="custom-step">

            <h3>3. Add a Message</h3>

            <div className="personal-message">

              <input
                type="text"
                placeholder="Write a short message..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setAdded(false);
                }}
                maxLength={70}
              />

              <span>✎</span>

            </div>

            <small className="message-count">
              {message.length}/70 characters
            </small>

          </div>

        </div>

        {/* GIFT SUMMARY */}

        <div className="gift-summary">

          <div className="summary-preview">

            <span
              className="summary-ribbon"
              style={{ backgroundColor: selectedRibbon }}
            />

            <div>
              <small>Your selection</small>
              <strong>{selectedGift}</strong>
            </div>

          </div>

          <button
            className="create-gift-button"
            onClick={handleAddGift}
          >
            Add My Gift →
          </button>

        </div>

        {added && (
          <p className="personalization-success">
            ✓ Your personalized gift has been added to your bag!
          </p>
        )}

      </div>

    </section>
  );
}

export default Personalization;
