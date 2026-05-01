import { useState, useEffect, useCallback } from "react";

const STATES = [
  {
    id: "red",
    nameUz: "TO'XTA",
    nameEn: "STOP",
    duration: 3000,
    activeColor: "#ef4444",
    glowColor: "rgba(239,68,68,0.4)",
    offColor: "#2d0a0a",
    instruction: "Mashinalar to'xtaydi",
  },
  {
    id: "yellow",
    nameUz: "TAYYORLAN",
    nameEn: "READY",
    duration: 1500,
    activeColor: "#f59e0b",
    glowColor: "rgba(245,158,11,0.4)",
    offColor: "#2a1f05",
    instruction: "Tayyor bo'ling",
  },
  {
    id: "green",
    nameUz: "YURING",
    nameEn: "GO",
    duration: 3000,
    activeColor: "#22c55e",
    glowColor: "rgba(34,197,94,0.4)",
    offColor: "#0a1f0a",
    instruction: "Mashinalar harakatlanadi",
  },
  {
    id: "yellow2",
    nameUz: "SEKINLAS",
    nameEn: "SLOW",
    duration: 1500,
    activeColor: "#f59e0b",
    glowColor: "rgba(245,158,11,0.4)",
    offColor: "#2a1f05",
    instruction: "Sekinlashing",
  },
];

const getLightId = (id) => (id === "yellow2" ? "yellow" : id);

export default function Svetafor() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [startTime, setStartTime] = useState(Date.now());
  const [speed, setSpeed] = useState(1);

  const current = STATES[currentIdx];
  const duration = current.duration / speed;
  const remaining = Math.max(0, duration - elapsed);
  const progress = Math.min(1, elapsed / duration);

  const goNext = useCallback(() => {
    setCurrentIdx((i) => (i + 1) % STATES.length);
    setElapsed(0);
    setStartTime(Date.now());
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      const now = Date.now();
      const el = now - startTime;
      if (el >= duration) {
        goNext();
      } else {
        setElapsed(el);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [paused, startTime, duration, goNext]);

  const handlePause = () => {
    if (!paused) {
      setPaused(true);
    } else {
      setStartTime(Date.now() - elapsed);
      setPaused(false);
    }
  };

  const handleNext = () => {
    goNext();
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setElapsed(0);
    setStartTime(Date.now());
    setPaused(false);
  };

  const activeLight = getLightId(current.id);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Sarlavha */}
        <div style={styles.header}>
          <h1 style={styles.title}>SVETAFOR</h1>
          <p style={styles.subtitle}>Traffic Light Simulator</p>
        </div>

        {/* Asosiy kontent */}
        <div style={styles.main}>
          {/* Svetafor ustuni */}
          <div style={styles.poleWrapper}>
            <div style={styles.poleBody}>
              {["red", "yellow", "green"].map((color) => {
                const stateData =
                  color === "yellow"
                    ? STATES[1]
                    : color === "red"
                      ? STATES[0]
                      : STATES[2];
                const isOn = activeLight === color;
                return (
                  <div key={color} style={styles.lightWrapper}>
                    <div
                      style={{
                        ...styles.light,
                        background: isOn
                          ? stateData.activeColor
                          : stateData.offColor,
                        boxShadow: isOn
                          ? `0 0 30px 10px ${stateData.glowColor}, 0 0 60px 20px ${stateData.glowColor}`
                          : "none",
                        transform: isOn ? "scale(1.05)" : "scale(1)",
                      }}
                    />
                  </div>
                );
              })}
            </div>
            <div style={styles.poleStick} />
            <div style={styles.poleBase} />
          </div>

          {/* Info panel */}
          <div style={styles.infoPanel}>
            {/* Holat */}
            <div style={styles.stateCard}>
              <div
                style={{
                  ...styles.stateIndicator,
                  background: current.activeColor,
                }}
              />
              <div>
                <p style={styles.stateMain}>{current.nameUz}</p>
                <p style={styles.stateSub}>{current.nameEn}</p>
              </div>
            </div>

            {/* Instruction */}
            <div style={styles.instructionCard}>
              <p style={styles.instructionText}>{current.instruction}</p>
            </div>

            {/* Timer */}
            <div style={styles.timerCard}>
              <div style={styles.timerRow}>
                <span style={styles.timerLabel}>Qolgan vaqt</span>
                <span style={styles.timerValue}>
                  {(remaining / 1000).toFixed(1)}s
                </span>
              </div>
              <div style={styles.progressBg}>
                <div
                  style={{
                    ...styles.progressFill,
                    width: `${(1 - progress) * 100}%`,
                    background: current.activeColor,
                  }}
                />
              </div>
            </div>

            {/* Tezlik */}
            <div style={styles.timerCard}>
              <div style={styles.timerRow}>
                <span style={styles.timerLabel}>Tezlik</span>
                <span style={styles.timerValue}>{speed}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.5"
                value={speed}
                onChange={(e) => {
                  setSpeed(Number(e.target.value));
                  setStartTime(Date.now() - elapsed);
                }}
                style={styles.slider}
              />
            </div>

            {/* Tugmalar */}
            <div style={styles.btnRow}>
              <button onClick={handlePause} style={styles.btn}>
                {paused ? "▶ Davom" : "⏸ Pauza"}
              </button>
              <button onClick={handleNext} style={styles.btn}>
                ⏭ Keyingisi
              </button>
              <button
                onClick={handleReset}
                style={{ ...styles.btn, ...styles.btnReset }}
              >
                ↺ Reset
              </button>
            </div>

            {/* Sikllar */}
            <div style={styles.cycleRow}>
              {STATES.map((s, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.cycleDot,
                    background:
                      i === currentIdx
                        ? s.activeColor
                        : "rgba(255,255,255,0.15)",
                    transform: i === currentIdx ? "scale(1.3)" : "scale(1)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Kod bo'limi */}
        <div style={styles.codeSection}>
          <p style={styles.codeTitle}>React manba kodi (asosiy qism)</p>
          <pre style={styles.codeBlock}>{`const STATES = [
  { id: 'red',    nameUz: "TO'XTA",   duration: 3000 },
  { id: 'yellow', nameUz: "TAYYORLAN", duration: 1500 },
  { id: 'green',  nameUz: "YURING",   duration: 3000 },
  { id: 'yellow', nameUz: "SEKINLAS", duration: 1500 },
];

const [currentIdx, setCurrentIdx] = useState(0);
const [elapsed, setElapsed] = useState(0);
const [startTime, setStartTime] = useState(Date.now());

useEffect(() => {
  if (paused) return;
  const interval = setInterval(() => {
    const el = Date.now() - startTime;
    if (el >= STATES[currentIdx].duration) {
      setCurrentIdx(i => (i + 1) % STATES.length);
      setElapsed(0);
      setStartTime(Date.now());
    } else {
      setElapsed(el);
    }
  }, 50);
  return () => clearInterval(interval);  // cleanup!
}, [paused, startTime, currentIdx]);`}</pre>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  container: {
    width: "100%",
    maxWidth: "860px",
  },
  header: {
    textAlign: "center",
    marginBottom: "2.5rem",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "800",
    color: "#fff",
    letterSpacing: "0.3em",
    margin: 0,
  },
  subtitle: {
    fontSize: "0.85rem",
    color: "rgba(255,255,255,0.4)",
    letterSpacing: "0.2em",
    margin: "4px 0 0",
  },
  main: {
    display: "flex",
    gap: "3rem",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "2.5rem",
  },
  poleWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  poleBody: {
    background: "#1e1e2e",
    border: "2px solid rgba(255,255,255,0.08)",
    borderRadius: "20px",
    padding: "20px 28px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  lightWrapper: {
    display: "flex",
    justifyContent: "center",
  },
  light: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    border: "3px solid rgba(0,0,0,0.5)",
    transition: "all 0.3s ease",
  },
  poleStick: {
    width: "14px",
    height: "70px",
    background: "rgba(255,255,255,0.15)",
  },
  poleBase: {
    width: "60px",
    height: "14px",
    background: "rgba(255,255,255,0.15)",
    borderRadius: "4px",
  },
  infoPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    minWidth: "260px",
    maxWidth: "320px",
  },
  stateCard: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    padding: "14px 18px",
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  stateIndicator: {
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    flexShrink: 0,
  },
  stateMain: {
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#fff",
    margin: 0,
    letterSpacing: "0.1em",
  },
  stateSub: {
    fontSize: "0.75rem",
    color: "rgba(255,255,255,0.4)",
    margin: "2px 0 0",
    letterSpacing: "0.15em",
  },
  instructionCard: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    padding: "10px 16px",
  },
  instructionText: {
    fontSize: "0.85rem",
    color: "rgba(255,255,255,0.6)",
    margin: 0,
  },
  timerCard: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    padding: "12px 16px",
  },
  timerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
  },
  timerLabel: {
    fontSize: "0.78rem",
    color: "rgba(255,255,255,0.4)",
    letterSpacing: "0.05em",
  },
  timerValue: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "#fff",
  },
  progressBg: {
    height: "6px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "3px",
    overflow: "hidden",
  },
  progressFill: {
    height: "6px",
    borderRadius: "3px",
    transition: "width 0.05s linear",
  },
  slider: {
    width: "100%",
    cursor: "pointer",
  },
  btnRow: {
    display: "flex",
    gap: "8px",
  },
  btn: {
    flex: 1,
    padding: "9px 8px",
    fontSize: "0.78rem",
    fontWeight: "600",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "8px",
    cursor: "pointer",
    letterSpacing: "0.03em",
    transition: "background 0.2s",
  },
  btnReset: {
    background: "rgba(239,68,68,0.15)",
    borderColor: "rgba(239,68,68,0.3)",
  },
  cycleRow: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    padding: "4px 0",
  },
  cycleDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    transition: "all 0.3s ease",
  },
  codeSection: {
    background: "rgba(0,0,0,0.4)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "14px",
    padding: "1.5rem",
  },
  codeTitle: {
    fontSize: "0.78rem",
    color: "rgba(255,255,255,0.4)",
    letterSpacing: "0.1em",
    margin: "0 0 12px",
  },
  codeBlock: {
    fontFamily: "'Fira Code', 'Courier New', monospace",
    fontSize: "0.75rem",
    color: "rgba(255,255,255,0.75)",
    margin: 0,
    lineHeight: "1.7",
    overflowX: "auto",
    whiteSpace: "pre",
  },
};
