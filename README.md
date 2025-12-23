#  EchoFlow — Voice-to-Text Desktop App

A cross-platform **voice-to-text desktop application** built using **Tauri** and **Deepgram**, developed as part of a technical assignment to evaluate real-time AI-powered desktop application development skills.

This project focuses on **core voice-to-text functionality**, prioritizing **clean architecture, real-time transcription, and usability** over pixel-perfect UI replication.

---

##  Project Overview

**EchoFlow** is a functional clone of *Wispr Flow*, designed to provide a seamless **push-to-talk voice input experience** on desktop platforms.

The application allows users to:

* Hold a button to speak
* Capture microphone audio in real time
* Stream audio to Deepgram
* Receive live transcriptions with low latency
* Copy or clear the transcribed text

The goal of this project is to demonstrate **practical engineering skills** in building AI-powered desktop applications using modern tools.

---

##  Tech Stack

### Desktop Framework

* **Tauri**

  * Cross-platform support (Windows, macOS, Linux)
  * Native system integration
  * Lightweight and performant compared to Electron

### Frontend

* **React**
* **Vite**
* Standard Web APIs for audio and networking

### Speech-to-Text

* **Deepgram API**

  * Real-time transcription via WebSocket
  * Low-latency speech recognition
  * Smart formatting and punctuation support

---

## Core Features Implemented

1. Push-to-Talk Voice Input  
   Intuitive “Hold to Talk” interaction.  
   Recording starts on press and stops on release.

2. Microphone Access & Audio Capture  
   Uses Web Audio API.  
   Handles system microphone permissions gracefully.  
   Converts audio to 16-bit PCM format for streaming.

3. Real-Time Transcription  
   Audio streamed to Deepgram via WebSocket.  
   Near real-time transcription with minimal latency.  
   Smart formatting and utterance segmentation enabled.

4. Display & Insert Text  
   Transcribed text displayed in a dedicated panel.  
   Copy button to insert text into other applications.  
   Clear button to reset the transcript.

5. Recording Controls & Feedback  
   Visual feedback when recording is active.  
   Button state changes clearly indicate recording status.

6. Error Handling  
   Handles microphone permission denial.  
   Handles network or WebSocket errors.  
   Prevents double-start or invalid audio states.

---

##  Development Priorities (How This Project Aligns)

### Functionality & User Workflow

* Simple, frictionless user flow
* No unnecessary UI or steps
* Core workflow mirrors real-world dictation tools

### Clean & Maintainable Architecture

* Readable, well-structured code
* Clear function responsibilities
* Defensive programming and cleanup logic

### Separation of Concerns

* **UI Layer**: React components and styling
* **Audio Layer**: Microphone capture and PCM conversion
* **Transcription Layer**: Deepgram WebSocket integration

### Reliable Audio Streaming

* Stable microphone capture
* Proper resource cleanup on stop
* Guards against invalid WebSocket states

### Fast & Accurate Transcription

* Real-time streaming
* Smart formatting and punctuation
* Final-only transcript handling to reduce noise

---

## Architecture Overview

<p align="center">
  <img src="docs/architecture_diagram.png" alt="Architecture Diagram" width="700"/>
</p>




**High-level components:**

* React UI (Tauri WebView)
* Audio Capture Layer (Web Audio API)
* Deepgram Speech-to-Text API

Each component has a **single, well-defined responsibility**, ensuring clarity and maintainability.

---

## Voice-to-Text Process Flow

<p align="center">
  <img src="docs/process_flow.png" alt="Process Flow Diagram" width="700"/>
</p>




**Flow Summary:**

1. User presses Push-to-Talk
2. Microphone access is requested
3. Audio is streamed to Deepgram
4. Transcription is received in real time
5. Recording stops on button release

---

##  Cross-Platform Support

This application runs on:

*  **Windows**
*  **macOS**
*  **Linux**

Tauri uses native system webviews on each platform, enabling a **single codebase** to work across all supported operating systems.

---

##  Known Limitations & Assumptions

* The application is optimized for **real-time streaming**, prioritizing responsiveness over perfect transcription accuracy.
* Very fast or unclear speech may slightly reduce accuracy, which is expected for live dictation systems.
* `ScriptProcessorNode` is used for simplicity; `AudioWorkletNode` would be preferable for production-grade systems.
* This project is a **functional prototype**, not a fully production-optimized application.

---

## 🧪 Setup & Run Instructions

### Prerequisites

* Node.js (v18+ recommended)
* Rust toolchain
* Tauri prerequisites for your OS
* A Deepgram API key

### Environment Setup

Create a `.env` file in the project root:

```env
VITE_DEEPGRAM_API_KEY=your_deepgram_api_key
```

### Install & Run

```bash
npm install
npm run tauri dev
```

---

## 📝 Final Notes

This project was built with a strong focus on:

* **Practical problem-solving**
* **Real-time AI integration**
* **Clean and explainable engineering decisions**

Rather than over-engineering or excessive styling, the emphasis was placed on delivering a **working, reliable, and maintainable prototype** that mirrors real-world voice-to-text desktop applications.

---

## Demo Video

[![EchoFlow Demo Video](docs/thumbnail.png)](https://drive.google.com/file/d/1sig_Zi-BQku1EqfkdD71JBs3ARaUgwBi/view?usp=sharing)


---


 