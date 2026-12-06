import type { CharacterId } from "../data";
import { BOX_POINTS, CONTAINER_POINTS } from "../rules";
import { SPRITE_H, SPRITE_W, drawCharacter, type Pose } from "./sprites";

export const W = 640;
export const H = 360;

const GROUND = 308;
const SCALE = 3;
const PLAYER_W = SPRITE_W * SCALE;
const PLAYER_H = SPRITE_H * SCALE;
const PLAYER_X = 88;
const FLOOR_Y = GROUND + 2 - PLAYER_H;

const GRAVITY = 2000;
const JUMP_VELOCITY = -830;
const JUMP_BUFFER = 0.12;
const START_SPEED = 290;
const MAX_SPEED = 620;
const ACCELERATION = 9;

const HEART = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
const CONTAINER_COLORS = ["#c0392b", "#2f6fa8", "#2a9d8f"];
const FLOWER_COLORS = ["#ff7aa8", "#7ab8ff", "#ffe27a", "#c89bff"];

interface Obstacle {
  kind: "box" | "container";
  x: number;
  w: number;
  h: number;
  points: number;
  color: string;
  passed: boolean;
}

interface Particle {
  kind: "heart" | "dust" | "text";
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  text?: string;
}

export interface GameEvents {
  onStart: () => void;
  onScore: (score: number) => void;
  onGameOver: (score: number) => void;
}

type State = "ready" | "running" | "dead";

function hash(n: number) {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
}

function mix(a: number[], b: number[], t: number) {
  return a.map((v, i) => Math.round(v + (b[i] - v) * t));
}

export class Game {
  state: State = "ready";
  score = 0;

  private ctx: CanvasRenderingContext2D;
  private character: CharacterId;
  private events: GameEvents;

  private raf = 0;
  private lastTime = 0;
  private destroyed = false;

  private time = 0;
  private runTime = 0;
  private scroll = 0;
  private speed = START_SPEED;

  private y = FLOOR_Y;
  private vy = 0;
  private onGround = true;
  private jumpBuffer = 0;
  private deadTime = 0;
  private deadRotation = 0;
  private overSent = false;

  private obstacles: Obstacle[] = [];
  private particles: Particle[] = [];
  private sinceSpawn = 0;
  private nextGap = 420;
  private dustTimer = 0;

  constructor(ctx: CanvasRenderingContext2D, character: CharacterId, events: GameEvents) {
    this.ctx = ctx;
    this.character = character;
    this.events = events;
    ctx.imageSmoothingEnabled = false;
  }

  start() {
    const loop = (t: number) => {
      if (this.destroyed) return;
      const dt = Math.min(0.033, (t - (this.lastTime || t)) / 1000);
      this.lastTime = t;
      this.step(dt);
      this.render();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
  }

  jump() {
    if (this.state === "dead") return;
    if (this.state === "ready") {
      this.state = "running";
      this.events.onStart();
    }
    this.jumpBuffer = JUMP_BUFFER;
    if (this.onGround) this.doJump();
  }

  // ---------- lógica ----------

  step(dt: number) {
    this.time += dt;
    this.updateParticles(dt);

    if (this.state === "ready") {
      this.scroll += 70 * dt;
      return;
    }

    if (this.state === "dead") {
      this.deadTime += dt;
      this.deadRotation += dt * 7;
      this.vy += GRAVITY * dt;
      this.y = Math.min(FLOOR_Y + 14, this.y + this.vy * dt);
      this.scroll += Math.max(0, 120 - this.deadTime * 200) * dt;
      if (!this.overSent && this.deadTime > 0.9) {
        this.overSent = true;
        this.events.onGameOver(this.score);
      }
      return;
    }

    this.runTime += dt;
    this.speed = Math.min(MAX_SPEED, START_SPEED + this.runTime * ACCELERATION);
    this.scroll += this.speed * dt;

    this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    if (this.onGround && this.jumpBuffer > 0) this.doJump();

    this.vy += GRAVITY * dt;
    this.y += this.vy * dt;
    if (this.y >= FLOOR_Y) {
      if (!this.onGround) this.puff(PLAYER_X + PLAYER_W / 2, GROUND, 5);
      this.y = FLOOR_Y;
      this.vy = 0;
      this.onGround = true;
    }

    if (this.onGround) {
      this.dustTimer -= dt;
      if (this.dustTimer <= 0) {
        this.dustTimer = 0.12;
        this.puff(PLAYER_X + 8, GROUND, 1);
      }
    }

    this.updateObstacles(dt);
  }

  private doJump() {
    this.vy = JUMP_VELOCITY;
    this.onGround = false;
    this.jumpBuffer = 0;
    this.puff(PLAYER_X + PLAYER_W / 2, GROUND, 4);
  }

  private updateObstacles(dt: number) {
    const travel = this.speed * dt;
    this.sinceSpawn += travel;
    for (const o of this.obstacles) o.x -= travel;

    if (this.sinceSpawn >= this.nextGap) this.spawn();

    const hx = PLAYER_X + 12;
    const hw = 22;
    const hy = this.y + 10;
    const hh = PLAYER_H - 12;

    for (const o of this.obstacles) {
      const ox = o.x + 3;
      const ow = o.w - 6;
      const oy = GROUND - o.h + 3;
      const oh = o.h - 3;

      if (hx < ox + ow && hx + hw > ox && hy < oy + oh && hy + hh > oy) {
        this.die();
        return;
      }

      if (!o.passed && o.x + o.w < hx) {
        o.passed = true;
        this.addPoints(o);
      }
    }

    this.obstacles = this.obstacles.filter((o) => o.x + o.w > -20);
  }

  private spawn() {
    const roll = Math.random();
    const x = W + 40;
    let groupWidth: number;

    if (roll < 0.5) {
      this.obstacles.push(this.makeBox(x));
      groupWidth = 44;
    } else if (roll < 0.65) {
      this.obstacles.push(this.makeBox(x), this.makeBox(x + 48));
      groupWidth = 92;
    } else {
      this.obstacles.push({
        kind: "container",
        x,
        w: 100,
        h: 64,
        points: CONTAINER_POINTS,
        color: CONTAINER_COLORS[Math.floor(Math.random() * CONTAINER_COLORS.length)],
        passed: false,
      });
      groupWidth = 100;
    }

    this.sinceSpawn = 0;
    this.nextGap = groupWidth + this.speed * 0.72 + 140 + Math.random() * 260;
  }

  private makeBox(x: number): Obstacle {
    return { kind: "box", x, w: 44, h: 44, points: BOX_POINTS, color: "#b9772f", passed: false };
  }

  private addPoints(o: Obstacle) {
    this.score += o.points;
    this.events.onScore(this.score);

    const px = PLAYER_X + PLAYER_W / 2;
    this.particles.push({
      kind: "text",
      x: px,
      y: this.y - 6,
      vx: 0,
      vy: -60,
      life: 0.9,
      maxLife: 0.9,
      size: 20,
      color: o.points > 1 ? "#ffe784" : "#ffffff",
      text: `+${o.points}`,
    });
    this.hearts(px, this.y, o.points > 1 ? 7 : 2);
  }

  private die() {
    this.state = "dead";
    this.vy = -520;
    this.hearts(PLAYER_X + PLAYER_W / 2, this.y + 20, 10, "#ff5c8a");
  }

  private puff(x: number, y: number, count: number) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        kind: "dust",
        x: x + (Math.random() - 0.5) * 16,
        y: y - 2,
        vx: -60 - Math.random() * 80,
        vy: -20 - Math.random() * 40,
        life: 0.35,
        maxLife: 0.35,
        size: 4,
        color: "#e9d3b4",
      });
    }
  }

  private hearts(x: number, y: number, count: number, color = "#ff7aa8") {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        kind: "heart",
        x,
        y,
        vx: (Math.random() - 0.5) * 160,
        vy: -80 - Math.random() * 120,
        life: 0.9 + Math.random() * 0.5,
        maxLife: 1.4,
        size: 2,
        color,
      });
    }
  }

  private updateParticles(dt: number) {
    for (const p of this.particles) {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === "heart") p.vy += 120 * dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
  }

  // ---------- desenho ----------

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, W, H);

    this.drawSky();
    this.drawBackgroundHearts();
    this.drawHills(0.08, 120, 30, "#6a3f94", 1);
    this.drawCastle();
    this.drawHills(0.2, 64, 18, "#4b2d78", 7);
    this.drawTrees();
    this.drawFireflies();
    this.drawGround();
    this.drawDecor();
    this.obstacles.forEach((o) => this.drawObstacle(o));
    this.drawPlayer();
    this.drawParticles();
  }

  private drawSky() {
    const ctx = this.ctx;
    const top = [43, 22, 87];
    const mid = [158, 63, 140];
    const horizon = [255, 170, 120];
    const bands = 24;
    const bandH = Math.ceil(GROUND / bands);

    for (let i = 0; i < bands; i++) {
      const t = i / (bands - 1);
      const c = t < 0.6 ? mix(top, mid, t / 0.6) : mix(mid, horizon, (t - 0.6) / 0.4);
      ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
      ctx.fillRect(0, i * bandH, W, bandH + 1);
    }

    for (let i = 0; i < 32; i++) {
      const x = hash(i + 1) * W;
      const y = hash(i + 50) * 130;
      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(this.time * 1.6 + i));
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = "#fff6d6";
      ctx.fillRect(Math.floor(x), Math.floor(y), 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  private drawBackgroundHearts() {
    const ctx = this.ctx;
    ctx.globalAlpha = 0.4;
    for (let i = 0; i < 8; i++) {
      const rise = (this.time * (10 + hash(i) * 8) + hash(i + 20) * H) % (H + 40);
      const x = hash(i + 10) * W + Math.sin(this.time * 0.8 + i) * 14;
      this.drawHeart(x, H - rise, 2 + (i % 2), "#ff9cc2");
    }
    ctx.globalAlpha = 1;
  }

  private drawHeart(x: number, y: number, cell: number, color: string) {
    const ctx = this.ctx;
    ctx.fillStyle = color;
    HEART.forEach((row, ry) => {
      for (let rx = 0; rx < row.length; rx++) {
        if (row[rx] === "1") ctx.fillRect(Math.floor(x + rx * cell), Math.floor(y + ry * cell), cell, cell);
      }
    });
  }

  private drawHills(factor: number, base: number, amp: number, color: string, seed: number) {
    const ctx = this.ctx;
    ctx.fillStyle = color;
    for (let x = 0; x < W; x += 4) {
      const wx = x + this.scroll * factor;
      const h = base + Math.sin(wx * 0.008 + seed) * amp + Math.sin(wx * 0.021 + seed * 2) * amp * 0.4;
      ctx.fillRect(x, GROUND - h, 4, h);
    }
  }

  private drawCastle() {
    const ctx = this.ctx;
    const period = 1500;
    const p = (this.scroll * 0.05 + 560) % period;
    const x = Math.floor(W + 150 - p);
    const base = GROUND - 70;
    const stone = "#5a2f7a";

    if (x > W || x < -220) return;

    ctx.fillStyle = stone;
    const blocks: [x: number, height: number, width: number][] = [
      [70, 110, 60],
      [40, 80, 30],
      [130, 90, 34],
      [10, 50, 30],
      [164, 60, 28],
    ];
    for (const [bx, bh, bw] of blocks) {
      ctx.fillRect(x + bx, base - bh, bw, bh + 70);
      for (let cx = 0; cx < bw; cx += 8) ctx.fillRect(x + bx + cx, base - bh - 5, 5, 5);
    }

    ctx.beginPath();
    ctx.moveTo(x + 36, base - 80);
    ctx.lineTo(x + 55, base - 118);
    ctx.lineTo(x + 74, base - 80);
    ctx.moveTo(x + 126, base - 90);
    ctx.lineTo(x + 147, base - 130);
    ctx.lineTo(x + 168, base - 90);
    ctx.fill();

    ctx.fillStyle = "#ffd27a";
    for (const [wx, wy] of [[96, 70], [52, 50], [144, 60], [20, 28], [174, 36]]) {
      ctx.fillRect(x + wx, base - wy, 5, 8);
    }
  }

  private drawTrees() {
    const ctx = this.ctx;
    const slot = 130;
    const far = this.scroll * 0.5;
    const first = Math.floor(far / slot);

    for (let k = -1; k < Math.ceil(W / slot) + 2; k++) {
      const idx = first + k;
      if (hash(idx + 9) < 0.25) continue;
      const x = k * slot - (far % slot) + hash(idx) * 60;
      const height = 50 + hash(idx + 3) * 40;
      const top = GROUND - height;

      ctx.fillStyle = "#3a2236";
      ctx.fillRect(x + 20, top + 20, 8, height - 16);
      ctx.fillStyle = "#1f5a3a";
      ctx.fillRect(x, top + 14, 48, 22);
      ctx.fillStyle = "#2b7a47";
      ctx.fillRect(x + 6, top + 2, 36, 22);
      ctx.fillStyle = "#3a9a58";
      ctx.fillRect(x + 14, top - 8, 20, 16);
    }
  }

  private drawFireflies() {
    const ctx = this.ctx;
    ctx.fillStyle = "#ffe98a";
    for (let i = 0; i < 14; i++) {
      const x = (hash(i + 70) * W + this.time * (6 + hash(i) * 8)) % W;
      const y = 80 + hash(i + 90) * 190 + Math.sin(this.time + i) * 8;
      ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(this.time * 1.8 + i * 2));
      ctx.fillRect(Math.floor(x), Math.floor(y), 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  private drawGround() {
    const ctx = this.ctx;
    ctx.fillStyle = "#3f9e4f";
    ctx.fillRect(0, GROUND, W, 8);
    ctx.fillStyle = "#8b5a34";
    ctx.fillRect(0, GROUND + 8, W, 16);
    ctx.fillStyle = "#5e3a20";
    ctx.fillRect(0, GROUND + 24, W, H - GROUND - 24);

    ctx.fillStyle = "#58c26a";
    const off = this.scroll % 16;
    for (let x = -off; x < W; x += 16) ctx.fillRect(x, GROUND - 3, 3, 4);

    ctx.fillStyle = "#4a2d18";
    const specOff = this.scroll % 48;
    for (let i = 0; i < Math.ceil(W / 48) + 1; i++) {
      const x = i * 48 - specOff + hash(i + Math.floor(this.scroll / 48)) * 20;
      ctx.fillRect(x, GROUND + 32 + (i % 3) * 8, 6, 4);
    }
  }

  private drawDecor() {
    const ctx = this.ctx;
    const slot = 90;
    const first = Math.floor(this.scroll / slot);

    for (let k = -1; k < Math.ceil(W / slot) + 2; k++) {
      const idx = first + k;
      const r = hash(idx + 200);
      if (r < 0.35) continue;
      const x = k * slot - (this.scroll % slot) + hash(idx + 5) * 50;

      if (r < 0.7) {
        const color = FLOWER_COLORS[Math.floor(hash(idx + 8) * FLOWER_COLORS.length)];
        ctx.fillStyle = "#2f7d3f";
        ctx.fillRect(x + 2, GROUND - 10, 2, 10);
        ctx.fillStyle = color;
        ctx.fillRect(x, GROUND - 16, 6, 6);
        ctx.fillStyle = "#fff6d6";
        ctx.fillRect(x + 2, GROUND - 14, 2, 2);
      } else {
        ctx.fillStyle = "#f2e8d5";
        ctx.fillRect(x + 4, GROUND - 8, 6, 8);
        ctx.fillStyle = "#d63a4a";
        ctx.fillRect(x, GROUND - 14, 14, 7);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x + 3, GROUND - 12, 3, 3);
        ctx.fillRect(x + 9, GROUND - 11, 2, 2);
      }
    }
  }

  private drawObstacle(o: Obstacle) {
    const ctx = this.ctx;
    const x = Math.floor(o.x);
    const y = GROUND - o.h;

    if (o.kind === "box") {
      ctx.fillStyle = "#6b3f17";
      ctx.fillRect(x, y, o.w, o.h);
      ctx.fillStyle = o.color;
      ctx.fillRect(x + 4, y + 4, o.w - 8, o.h - 8);
      ctx.fillStyle = "#d9954a";
      ctx.fillRect(x + 4, y + 4, o.w - 8, 4);
      ctx.strokeStyle = "#8f5a22";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 8);
      ctx.lineTo(x + o.w - 8, y + o.h - 8);
      ctx.moveTo(x + o.w - 8, y + 8);
      ctx.lineTo(x + 8, y + o.h - 8);
      ctx.stroke();
      return;
    }

    ctx.fillStyle = "#1d1d26";
    ctx.fillRect(x, y, o.w, o.h);
    ctx.fillStyle = o.color;
    ctx.fillRect(x + 3, y + 3, o.w - 6, o.h - 6);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    for (let cx = x + 10; cx < x + o.w - 8; cx += 8) ctx.fillRect(cx, y + 6, 3, o.h - 12);
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(x + 3, y + 3, o.w - 6, 4);
    ctx.fillStyle = "#f4e9c9";
    ctx.fillRect(x + 12, y + o.h - 16, 24, 5);
    ctx.fillStyle = "#1d1d26";
    ctx.fillRect(x + o.w - 6, y + 3, 3, o.h - 6);
  }

  private drawPlayer() {
    const ctx = this.ctx;
    const frame = Math.floor(this.runTime * 11) % 2;
    let pose: Pose = "idle";
    if (this.state === "dead" || !this.onGround) pose = "jump";
    else if (this.state === "running") pose = frame === 0 ? "run0" : "run1";

    let bob = 0;
    if (this.state === "running" && this.onGround) bob = frame === 0 ? 0 : -3;
    if (this.state === "ready") bob = Math.floor(this.time * 2.5) % 2 === 0 ? 0 : -3;

    const alt = Math.max(0, FLOOR_Y - this.y);
    const shadowW = Math.max(14, 34 - alt * 0.1);
    ctx.fillStyle = "rgba(20,8,30,0.28)";
    ctx.fillRect(PLAYER_X + PLAYER_W / 2 - shadowW / 2, GROUND, shadowW, 5);

    if (this.state === "dead") {
      ctx.save();
      ctx.translate(PLAYER_X + PLAYER_W / 2, this.y + PLAYER_H / 2);
      ctx.rotate(Math.min(this.deadRotation, Math.PI / 2));
      drawCharacter(ctx, this.character, -PLAYER_W / 2, -PLAYER_H / 2, pose, SCALE);
      ctx.restore();
      return;
    }

    drawCharacter(ctx, this.character, PLAYER_X, this.y + bob, pose, SCALE);
  }

  private drawParticles() {
    const ctx = this.ctx;
    for (const p of this.particles) {
      ctx.globalAlpha = Math.min(1, (p.life / p.maxLife) * 1.5);
      if (p.kind === "heart") this.drawHeart(p.x, p.y, p.size, p.color);
      else if (p.kind === "dust") {
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
      } else if (p.text) {
        ctx.font = `bold ${p.size}px ui-monospace, monospace`;
        ctx.fillStyle = "#2b1236";
        ctx.fillText(p.text, p.x + 1, p.y + 1);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      }
    }
    ctx.globalAlpha = 1;
  }
}
