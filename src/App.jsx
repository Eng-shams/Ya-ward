import "./App.css";

export default function App() {
  return (
    <div className="page">
      <div className="overlay"></div>

      <div className="container">
        <h1>يا وردة في البستان ✨🌹</h1>

        <div className="video-card">
          <video
            src="/dance.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>
    </div>
  );
}