import React, { useEffect, useRef, useState } from "react";
import { TextField } from "@mui/material";
import "../styles/Videomeet.css";

export default function Videomeet() {
  const localVideoRef = useRef(null);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const [askForUsername, setAskForUsername] = useState(true);
  const [username, setUsername] = useState("");

  useEffect(() => {
    let stream;

    const getPermission = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        setVideoAvailable(stream.getVideoTracks().length > 0);
        setAudioAvailable(stream.getAudioTracks().length > 0);

        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Unable to access camera or microphone:", error);
        setVideoAvailable(false);
        setAudioAvailable(false);
      }
    };

    if (navigator.mediaDevices?.getUserMedia) {
      getPermission();
    } else {
      setVideoAvailable(false);
      setAudioAvailable(false);
    }

    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const joinMeeting = () => {
    if (username.trim()) {
      setAskForUsername(false);
    }
  };

  return (
    <div>
      {askForUsername ? (
        <div>
          <h2>Enter into lobby</h2>
          <TextField
            label="Username"
            variant="outlined"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") joinMeeting();
            }}
          />
          <button type="button" onClick={joinMeeting} disabled={!username.trim()}>
            Join
          </button>

          <div>
            <video ref={localVideoRef} autoPlay muted playsInline />
          </div>

          {!videoAvailable && <p>Camera access is unavailable.</p>}
          {!audioAvailable && <p>Microphone access is unavailable.</p>}
        </div>
      ) : (
        <h2>Welcome, {username}</h2>
      )}
    </div>
  );
}
