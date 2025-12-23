import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");

  const socketRef = useRef(null);
  const audioContextRef = useRef(null);
  const processorRef = useRef(null);
  const mediaStreamRef = useRef(null);

  // ===============================
  // START RECORDING
  // ===============================
  const startRecording = async () => {
    if (isRecording) return;

    try {
      // Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // Create AudioContext (16kHz for Deepgram)
      const audioContext = new AudioContext({ sampleRate: 16000 });
      audioContextRef.current = audioContext;

      const source = audioContext.createMediaStreamSource(stream);
      const processor = audioContext.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      source.connect(processor);
      processor.connect(audioContext.destination);

      // Create Deepgram WebSocket
      const socket = new WebSocket(
            "wss://api.deepgram.com/v1/listen?encoding=linear16&sample_rate=16000&punctuate=true&smart_format=true&utterances=true",
            ["token", import.meta.env.VITE_DEEPGRAM_API_KEY]
      );

      socketRef.current = socket;

      socket.onopen = () => {
        console.log("Deepgram WebSocket connected");
      };

      socket.onmessage = (message) => {
        const data = JSON.parse(message.data);

        const isFinal = data.is_final;
        const text = data.channel?.alternatives?.[0]?.transcript;

        if (isFinal && text) {
          setTranscript((prev) => prev + " " + text);
        }
      };


      socket.onerror = (err) => {
        console.error("Deepgram WebSocket error", err);
      };

      // Stream audio to Deepgram
      processor.onaudioprocess = (event) => {
        if (
          !socketRef.current ||
          socketRef.current.readyState !== WebSocket.OPEN
        )
          return;

        const input = event.inputBuffer.getChannelData(0);
        const pcm16 = new Int16Array(input.length);

        for (let i = 0; i < input.length; i++) {
          pcm16[i] = Math.max(-1, Math.min(1, input[i])) * 0x7fff;
        }

        socketRef.current.send(pcm16.buffer);
      };

      setIsRecording(true);
    } catch (err) {
      alert("Microphone access or network error");
      console.error(err);
    }
  };

  // ===============================
  // STOP RECORDING
  // ===============================
  const stopRecording = () => {
    if (!isRecording) return;

    setIsRecording(false);

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }

    if (
      audioContextRef.current &&
      audioContextRef.current.state !== "closed"
    ) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (socketRef.current) {
      socketRef.current.close();
      socketRef.current = null;
    }

    console.log("Recording stopped");
  };

  // ===============================
  // TRANSCRIPT ACTIONS
  // ===============================
  const clearTranscript = () => {
    setTranscript("");
  };

  const copyTranscript = async () => {
    if (!transcript) return;
    await navigator.clipboard.writeText(transcript);
    alert("Transcript copied to clipboard");
  };

  // ===============================
  // UI
  // ===============================
 return (
  <div className="app">
    {/* Header */}
    <header className="header">
      <h2 className="company">Subspace</h2>
      <p className="product">EchoFlow · Voice to Text</p>
    </header>

    {/* Main */}
    <main className="container">
      <p className="instruction">Hold the button and speak</p>

      <button
        className={`record-btn ${isRecording ? "recording" : ""}`}
        onMouseDown={startRecording}
        onMouseUp={stopRecording}
        onMouseLeave={stopRecording}
      >
        {isRecording ? "Listening…" : "Hold to Talk"}
      </button>

      <div className="transcript">
        {transcript || "Your speech will appear here…"}
      </div>

      <div className="actions">
        <button onClick={copyTranscript} disabled={!transcript}>
          Copy
        </button>
        <button onClick={clearTranscript} disabled={!transcript}>
          Clear
        </button>
      </div>
    </main>
  </div>
);

}

export default App;
