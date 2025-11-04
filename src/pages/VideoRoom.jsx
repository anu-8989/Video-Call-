"use client"

import { useState } from "react"
import { useParams } from "react-router-dom"
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt"

const VideoRoom = () => {
  const { roomID } = useParams()
  const [userName, setUserName] = useState("")
  const [isJoined, setIsJoined] = useState(false)

  const myMeeting = async (element) => {
    const appID = 1170252516
    const serverSecret = "6e4415c76ddbe28edd899aade8f46839"

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      Date.now().toString(),
      userName || "Guest User",
    )

    const zp = ZegoUIKitPrebuilt.create(kitToken)
    zp.joinRoom({
      container: element,
      sharedLinks: [
        {
          name: "Copy link",
          url: `http://localhost:5175/room/${roomID}`,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.GroupCall,
      },
    })
  }

  const handleJoin = () => {
    if (userName.trim()) {
      setIsJoined(true)
    } else {
      alert("Please enter your name")
    }
  }

  if (!isJoined) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          backgroundColor: "#f5f5f5",
        }}
      >
        <div
          style={{
            padding: "40px",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            width: "100%",
            maxWidth: "400px",
          }}
        >
          <h2 style={{ marginBottom: "20px", textAlign: "center", color: "#333" }}>Join Video Room</h2>
          <p style={{ marginBottom: "10px", color: "#666" }}>Room ID: {roomID}</p>

          <input
            type="text"
            placeholder="Enter your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleJoin()}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              fontSize: "16px",
              boxSizing: "border-box",
            }}
          />

          <button
            onClick={handleJoin}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Join Room
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div ref={myMeeting} />
    </div>
  )
}

export default VideoRoom
