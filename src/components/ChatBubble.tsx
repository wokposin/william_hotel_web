import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaComment } from "react-icons/fa";
import { useModal } from "../context/ConfirmModalContext";

const DraggableChatBubble = () => {
  const navigate = useNavigate();
  const { openModal, closeModal } = useModal();

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragged, setDragged] = useState(false);


  useEffect(() => {
    const updatePosition = () => {
      const x = window.innerWidth - 80; // bubble width + margin
      const y = window.innerHeight - 80; // bubble height + margin
      setPosition({ x, y });
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setDragging(true);
    setDragged(false); // reset drag flag
    setOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (dragging) {
      setPosition({
        x: e.clientX - offset.x,
        y: e.clientY - offset.y,
      });
      setDragged(true); // mark as dragged
    }
  };

  
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
  const touch = e.touches[0];
  setDragging(true);
  setDragged(false);
  setOffset({
    x: touch.clientX - position.x,
    y: touch.clientY - position.y,
  });
};

const handleTouchMove = (e: TouchEvent) => {
  if (dragging) {
    const touch = e.touches[0];
    setPosition({
      x: touch.clientX - offset.x,
      y: touch.clientY - offset.y,
    });
    setDragged(true);
  }
};

const handleTouchEnd = () => {
  setDragging(false);
};

useEffect(() => {
  window.addEventListener("touchmove", handleTouchMove);
  window.addEventListener("touchend", handleTouchEnd);
  return () => {
    window.removeEventListener("touchmove", handleTouchMove);
    window.removeEventListener("touchend", handleTouchEnd);
  };
}, [dragging, offset]);


  const handleMouseUp = () => {
    setDragging(false);
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  });

  return (
   <div
  onMouseDown={handleMouseDown}
  onTouchStart={handleTouchStart} // touch support
  onClick={() => {
     !dragged && openModal(
      "Chat Feature Coming Soon 🚀",
      "The chat feature is not yet available. You can go to your profile to hide the chat icon for now. Stay tuned for the release!",
      closeModal,
      false,
      "Close"
    );
    // !dragged && navigate("/chat");
  }}
  style={{
    position: "fixed",
    left: position.x,
    top: position.y,
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    backgroundColor: "#2563EB",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "grab",
    boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
    zIndex: 50,
  }}
>
  <span className="text-white text-2xl">{FaComment({})}</span>
</div>

  );
};

export default DraggableChatBubble;