// King Von short · CHECKS WITHOUT RENDERING (kit camera checker + the user's rules that can be measured).
//   npx esbuild shorts/king-von/checks.ts --bundle --platform=node --outfile=out/kv_checks.cjs --log-level=error && node out/kv_checks.cjs
// Exit 0 = all PASS. Contacts: the cash and the gavel are placed on the solved hand by construction, the feet never walk (stance only).
import { checkCamera } from "../../checkers/camera_check";
import { cam, SHOTS, FRAMES, HEIGHT, FPS, EV, OVERLAYS } from "./layout";
import { otherTurned, POSES } from "./acting";

const lines: string[] = []; let pass = true;
const rule = (ok: boolean, msg: string) => { lines.push(`${ok ? "PASS" : "FAIL"}  ${msg}`); if (!ok) pass = false; };

// 1) the kit's camera checker, with the cuts declared at every shot start and the loop (last frame -> first frame)
const cuts = SHOTS.slice(1).map((s) => s.f0);
const c = checkCamera({ frames: FRAMES, height: HEIGHT, shot: cam, cuts, limits: { maxCuts: 13, loop: true } });
lines.push(...c.lines); if (!c.pass) pass = false;

// 2) cut rate (NEXT-CHAT-PROMPT): hook up to 30 s 15-21 cuts/min, after that 10-16 cuts/min
const hookEnd = 30 * FPS, hookCuts = cuts.filter((f) => f < hookEnd).length, tailCuts = cuts.filter((f) => f >= hookEnd).length;
const rHook = hookCuts / (hookEnd / FPS / 60), rTail = tailCuts / ((FRAMES - hookEnd) / FPS / 60);
rule(rHook >= 15 && rHook <= 21, `cut rate 0-30 s: ${hookCuts} cuts = ${rHook.toFixed(1)}/min (15-21)`);
rule(rTail >= 10 && rTail <= 16, `cut rate 30 s-end: ${tailCuts} cuts = ${rTail.toFixed(1)}/min (10-16)`);

// 3) Lil Durk: no face before 17 s (he only starts turning at EV.durkTurns[0] >= 510 = 17 s)
let faceEarly = -1; for (let f = 0; f < 510; f++) if (otherTurned(f) > 0) { faceEarly = f; break; }
rule(faceEarly < 0 && EV.durkTurns[0] >= 510, `Lil Durk faces away until 17 s (turns at f${EV.durkTurns[0]})`);

// 4) the loop: the last frame shows the same camera and the same cast as frame 0
const a = cam(0), b = cam(FRAMES - 1), d = Math.hypot(a.pos[0] - b.pos[0], a.pos[1] - b.pos[1], a.pos[2] - b.pos[2]);
const castSame = POSES.every((p) => p.on(0) === p.on(FRAMES - 1));
rule(d < 0.02 && Math.abs(a.fov - b.fov) < 0.5 && castSame, `loop: last frame = first frame (camera ${(d * 100).toFixed(1)} cm apart, same cast: ${castSame})`);

// 5) the man is never on screen with the two rappers (no shooter is shown)
let together = -1; for (let f = 0; f < FRAMES; f++) { const on = POSES.filter((p) => p.on(f)).map((p) => p.id); if (on.includes("man") && (on.includes("von") || on.includes("other"))) { together = f; break; } }
rule(together < 0, `the man is never in a shot with the rappers${together >= 0 ? ` (f${together})` : ""}`);

// 6) overlays inside the frame range, not overlapping each other
const ov = [...OVERLAYS].sort((x, y) => x.f0 - y.f0); let ovOk = ov.every((o) => o.f0 >= 0 && o.f1 <= FRAMES && o.f1 > o.f0);
for (let i = 1; i < ov.length; i++) if (ov[i].f0 < ov[i - 1].f1) ovOk = false;
rule(ovOk, `${ov.length} overlays in range and not overlapping`);

console.log(lines.join("\n")); console.log(`RESULT: ${pass ? "PASS" : "FAIL"}`); process.exit(pass ? 0 : 1);
