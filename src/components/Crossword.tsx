"use client";

import { useMemo, useRef, useState } from "react";
import { crossword, type Entry } from "@/data/crossword";

type Cell = { answer: string; number?: number; across?: number; down?: number };
type Dir = "across" | "down";

/** Builds the grid, numbers the starting squares in reading order, and maps each square to its words. */
function build() {
  const { size, entries } = crossword;
  const grid: (Cell | null)[][] = Array.from({ length: size }, () => Array(size).fill(null));
  entries.forEach((e, idx) => {
    [...e.answer].forEach((ch, i) => {
      const r = e.dir === "across" ? e.row : e.row + i;
      const c = e.dir === "across" ? e.col + i : e.col;
      const cell = grid[r][c] ?? { answer: ch };
      cell[e.dir] = idx;
      grid[r][c] = cell;
    });
  });
  let n = 0;
  const numbers = new Map<number, number>();
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) {
      const starts = entries.map((e, i) => (e.row === r && e.col === c ? i : -1)).filter((i) => i >= 0);
      if (starts.length) {
        n += 1;
        grid[r][c]!.number = n;
        starts.forEach((i) => numbers.set(i, n));
      }
    }
  return { grid, numbers };
}

const cellsOf = (e: Entry) =>
  [...e.answer].map((_, i) => (e.dir === "across" ? [e.row, e.col + i] : [e.row + i, e.col]) as [number, number]);

export function Crossword() {
  const { grid, numbers } = useMemo(build, []);
  const size = crossword.size;
  const [letters, setLetters] = useState<string[][]>(() => Array.from({ length: size }, () => Array(size).fill("")));
  const [active, setActive] = useState<{ r: number; c: number; dir: Dir }>({ r: 8, c: 1, dir: "across" });
  const [checked, setChecked] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[][]>(Array.from({ length: size }, () => Array(size).fill(null)));

  const activeEntry = (() => {
    const cell = grid[active.r][active.c];
    if (!cell) return null;
    const idx = cell[active.dir] ?? cell[active.dir === "across" ? "down" : "across"];
    return idx === undefined ? null : idx;
  })();
  const activeCells = new Set(activeEntry === null ? [] : cellsOf(crossword.entries[activeEntry]).map(([r, c]) => `${r}-${c}`));

  const solved = grid.every((row, r) => row.every((cell, c) => !cell || letters[r][c] === cell.answer));

  const focus = (r: number, c: number, dir: Dir) => {
    setActive({ r, c, dir });
    refs.current[r][c]?.focus();
  };

  const step = (r: number, c: number, dir: Dir, delta: number) => {
    const nr = dir === "down" ? r + delta : r;
    const nc = dir === "across" ? c + delta : c;
    if (grid[nr]?.[nc]) focus(nr, nc, dir);
  };

  const onKey = (r: number, c: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    const dir = grid[r][c]![active.dir] !== undefined ? active.dir : active.dir === "across" ? "down" : "across";
    if (e.key === "Backspace") {
      e.preventDefault();
      if (letters[r][c]) set(r, c, "");
      else step(r, c, dir, -1);
    } else if (e.key === "ArrowRight") step(r, c, "across", 1);
    else if (e.key === "ArrowLeft") step(r, c, "across", -1);
    else if (e.key === "ArrowDown") step(r, c, "down", 1);
    else if (e.key === "ArrowUp") step(r, c, "down", -1);
    else if (/^[a-z]$/i.test(e.key)) {
      e.preventDefault();
      set(r, c, e.key.toUpperCase());
      step(r, c, dir, 1);
    }
  };

  const set = (r: number, c: number, v: string) => {
    setChecked(false);
    setLetters((cur) => cur.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row)));
  };

  const onClickCell = (r: number, c: number) => {
    const cell = grid[r][c]!;
    if (active.r === r && active.c === c && cell.across !== undefined && cell.down !== undefined) {
      setActive({ r, c, dir: active.dir === "across" ? "down" : "across" });
    } else {
      setActive({ r, c, dir: cell[active.dir] !== undefined ? active.dir : cell.across !== undefined ? "across" : "down" });
    }
  };

  const reveal = () => setLetters(grid.map((row) => row.map((cell) => cell?.answer ?? "")));
  const clear = () => {
    setChecked(false);
    setLetters(Array.from({ length: size }, () => Array(size).fill("")));
  };

  const clueList = (dir: Dir) =>
    crossword.entries
      .map((e, i) => ({ e, i, n: numbers.get(i)! }))
      .filter((x) => x.e.dir === dir)
      .sort((a, b) => a.n - b.n);

  return (
    <div className="xw">
      <div className="xw-board">
        <div className="xw-grid" style={{ ["--size" as string]: size }} role="grid" aria-label="Crossword">
          {grid.map((row, r) =>
            row.map((cell, c) =>
              cell ? (
                <div
                  key={`${r}-${c}`}
                  className={`xw-cell${activeCells.has(`${r}-${c}`) ? " in-word" : ""}${active.r === r && active.c === c ? " is-active" : ""}${
                    checked && letters[r][c] && letters[r][c] !== cell.answer ? " is-wrong" : ""
                  }`}
                >
                  {cell.number && <span className="xw-num">{cell.number}</span>}
                  <input
                    ref={(el) => {
                      refs.current[r][c] = el;
                    }}
                    value={letters[r][c]}
                    maxLength={1}
                    aria-label={`Row ${r + 1}, column ${c + 1}`}
                    onFocus={() => onClickCell(r, c)}
                    onClick={() => onClickCell(r, c)}
                    onKeyDown={(e) => onKey(r, c, e)}
                    onChange={(e) => {
                      const v = e.target.value.slice(-1).toUpperCase();
                      if (/^[A-Z]$/.test(v)) {
                        set(r, c, v);
                        step(r, c, active.dir, 1);
                      }
                    }}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                  />
                </div>
              ) : (
                <div key={`${r}-${c}`} className="xw-block" aria-hidden="true" />
              ),
            ),
          )}
        </div>
        <div className="xw-actions">
          <button type="button" onClick={() => setChecked(true)}>Check</button>
          <button type="button" onClick={reveal}>Reveal</button>
          <button type="button" onClick={clear}>Clear</button>
          <span className="xw-status" aria-live="polite">
            {solved ? "Solved. You know Yano well." : checked ? "Wrong letters are marked." : " "}
          </span>
        </div>
      </div>
      <div className="xw-clues">
        {(["across", "down"] as Dir[]).map((dir) => (
          <div key={dir}>
            <h3>{dir === "across" ? "Across" : "Down"}</h3>
            <ol>
              {clueList(dir).map(({ e, i, n }) => (
                <li key={i} className={activeEntry === i ? "is-active" : undefined}>
                  <button type="button" onClick={() => focus(e.row, e.col, e.dir)}>
                    <b>{n}</b> {e.clue} ({e.answer.length})
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ))}
        <aside className="xw-note">
          <h3>Solver&rsquo;s corner</h3>
          <p>
            Every answer is printed somewhere in this edition: on the front page and in Business, Technology, Campus and
            Sports. Stuck? Turn back a few pages, or press Reveal.
          </p>
        </aside>
      </div>
    </div>
  );
}
