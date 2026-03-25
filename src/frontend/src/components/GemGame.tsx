import { useCallback, useEffect, useRef, useState } from "react";

interface Player {
  x: number;
  y: number;
  size: number;
}

interface Gem {
  x: number;
  y: number;
  size: number;
  id: number;
}

interface GemGameProps {
  onScoreUpdate?: (score: number) => void;
}

const CANVAS_W = 600;
const CANVAS_H = 400;

export function GemGame({ onScoreUpdate }: GemGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef<Player>({ x: 50, y: 180, size: 30 });
  const gemsRef = useRef<Gem[]>([]);
  const scoreRef = useRef(0);
  const gemIdRef = useRef(0);
  const animFrameRef = useRef<number>(0);
  const spawnTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const keysRef = useRef<Set<string>>(new Set());
  const [displayScore, setDisplayScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);

  const resetGame = useCallback(() => {
    playerRef.current = { x: 50, y: 180, size: 30 };
    gemsRef.current = [];
    scoreRef.current = 0;
    gemIdRef.current = 0;
    setDisplayScore(0);
    setGameOver(false);
  }, []);

  const spawnGem = useCallback(() => {
    gemsRef.current.push({
      x: CANVAS_W,
      y: Math.random() * (CANVAS_H - 20),
      size: 15,
      id: gemIdRef.current++,
    });
  }, []);

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const player = playerRef.current;

    if (keysRef.current.has("ArrowUp")) player.y = Math.max(0, player.y - 4);
    if (keysRef.current.has("ArrowDown"))
      player.y = Math.min(CANVAS_H - player.size, player.y + 4);

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.strokeStyle = "rgba(225,29,46,0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < CANVAS_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_H);
      ctx.stroke();
    }
    for (let y = 0; y < CANVAS_H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_W, y);
      ctx.stroke();
    }

    ctx.shadowColor = "#e11d2e";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#e11d2e";
    ctx.fillRect(player.x, player.y, player.size, player.size);
    ctx.shadowBlur = 0;
    ctx.font = "20px serif";
    ctx.textAlign = "center";
    ctx.fillText("🎒", player.x + player.size / 2, player.y + player.size - 4);

    const alive: Gem[] = [];
    for (const gem of gemsRef.current) {
      gem.x -= 4;
      if (gem.x + gem.size < 0) continue;

      if (
        player.x < gem.x + gem.size &&
        player.x + player.size > gem.x &&
        player.y < gem.y + gem.size &&
        player.y + player.size > gem.y
      ) {
        scoreRef.current++;
        setDisplayScore(scoreRef.current);
        onScoreUpdate?.(scoreRef.current);
        continue;
      }

      ctx.shadowColor = "#35c6ff";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#35c6ff";
      ctx.fillRect(gem.x, gem.y, gem.size, gem.size);
      ctx.shadowBlur = 0;
      ctx.font = "12px serif";
      ctx.textAlign = "center";
      ctx.fillText("💎", gem.x + gem.size / 2, gem.y + gem.size - 1);
      alive.push(gem);
    }
    gemsRef.current = alive;

    ctx.shadowColor = "#e11d2e";
    ctx.shadowBlur = 8;
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px 'Orbitron', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`GEMS: ${scoreRef.current}`, 16, 28);
    ctx.shadowBlur = 0;

    animFrameRef.current = requestAnimationFrame(gameLoop);
  }, [onScoreUpdate]);

  const startGame = useCallback(() => {
    resetGame();
    setStarted(true);
  }, [resetGame]);

  useEffect(() => {
    if (!started || gameOver) return;

    animFrameRef.current = requestAnimationFrame(gameLoop);
    spawnTimerRef.current = setInterval(spawnGem, 1000);

    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.key);
      if (["ArrowUp", "ArrowDown"].includes(e.key)) e.preventDefault();
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [started, gameOver, gameLoop, spawnGem]);

  useEffect(() => {
    if (started) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.strokeStyle = "rgba(225,29,46,0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < CANVAS_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_H);
      ctx.stroke();
    }
    for (let y = 0; y < CANVAS_H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_W, y);
      ctx.stroke();
    }
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 20px 'Orbitron', monospace";
    ctx.textAlign = "center";
    ctx.shadowColor = "#e11d2e";
    ctx.shadowBlur = 10;
    ctx.fillText("🎒 BAGWORKER GEM GAME", CANVAS_W / 2, CANVAS_H / 2 - 20);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.font = "14px 'Orbitron', monospace";
    ctx.fillText("PRESS START TO PLAY", CANVAS_W / 2, CANVAS_H / 2 + 20);
  }, [started]);

  const handleMoveUp = () => {
    playerRef.current.y = Math.max(0, playerRef.current.y - 20);
  };
  const handleMoveDown = () => {
    playerRef.current.y = Math.min(
      CANVAS_H - playerRef.current.size,
      playerRef.current.y + 20,
    );
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="rounded-2xl card-red-border max-w-full"
          style={{ maxWidth: "100%", height: "auto" }}
          data-ocid="game.canvas_target"
        />
        {!started && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={startGame}
              className="bg-primary text-white font-orbitron font-bold text-sm uppercase px-8 py-3 rounded-xl glow-red hover:opacity-90 transition-opacity"
              data-ocid="game.primary_button"
            >
              START GAME
            </button>
          </div>
        )}
      </div>

      {started && (
        <div className="flex items-center gap-6">
          <div className="font-orbitron text-sm text-muted-foreground">
            SCORE:
          </div>
          <div className="font-orbitron text-2xl font-bold text-primary glow-red-text">
            {displayScore} <span className="text-accent">💎</span>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="bg-secondary text-foreground font-orbitron text-xs uppercase px-4 py-2 rounded-lg border border-border hover:border-primary transition-colors"
            data-ocid="game.secondary_button"
          >
            RESTART
          </button>
        </div>
      )}

      {started && (
        <div className="flex gap-4 md:hidden">
          <button
            type="button"
            onTouchStart={(e) => {
              e.preventDefault();
              handleMoveUp();
            }}
            onMouseDown={handleMoveUp}
            className="bg-secondary border border-primary text-foreground font-orbitron text-xl px-6 py-3 rounded-xl glow-red-sm active:scale-95"
            data-ocid="game.toggle"
          >
            ▲
          </button>
          <button
            type="button"
            onTouchStart={(e) => {
              e.preventDefault();
              handleMoveDown();
            }}
            onMouseDown={handleMoveDown}
            className="bg-secondary border border-primary text-foreground font-orbitron text-xl px-6 py-3 rounded-xl glow-red-sm active:scale-95"
            data-ocid="game.toggle"
          >
            ▼
          </button>
        </div>
      )}

      <p className="text-muted-foreground text-xs font-orbitron">
        USE ↑↓ ARROW KEYS TO MOVE • COLLECT GEMS 💎
      </p>
    </div>
  );
}
