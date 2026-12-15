"use client";
import { useState } from "react";
import { report } from "./demo";
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const rates = [
  [88, 93, 90, 97, 93.75],
  [84, 87, 85, 91, 89],
  [86, 82, 89, 85, 87],
];
function curve(values: number[]) {
  return values
    .map((n, i) =>
      i === 0
        ? "M0 " + (100 - n) * 8
        : "C" +
          (i * 120 - 60) +
          " " +
          (100 - values[i - 1]) * 8 +
          " " +
          (i * 120 - 60) +
          " " +
          (100 - n) * 8 +
          " " +
          i * 120 +
          " " +
          (100 - n) * 8,
    )
    .join(" ");
}
export function Attendance() {
  const [week, setWeek] = useState(0);
  const [now, prior] = rates.slice(week);
  return (
    <section className="card chart">
      <div className="row">
        <h2>Employee attendance</h2>
        <select
          aria-label="Attendance week"
          value={week}
          onChange={(e) => setWeek(+e.target.value)}
        >
          <option value="0">Dec 7 – 11</option>
          <option value="1">Nov 30 – Dec 4</option>
        </select>
      </div>
      <div className="flex gap-5 mt-4 legend">
        <span>
          <i />
          Selected week
        </span>
        <span>
          <i className="purple" />
          Previous week
        </span>
      </div>
      <div className="plot">
        {[100, 95, 90, 85, 80].map((n) => (
          <div className="gridline" key={n}>
            <span>{n}%</span>
          </div>
        ))}
        <svg aria-hidden viewBox="0 0 480 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id="fill" x2="0" y2="1">
              <stop stopColor="#12b79e" stopOpacity=".26" />
              <stop offset="1" stopColor="#12b79e" stopOpacity=".01" />
            </linearGradient>
          </defs>
          <path d={curve(now) + " L480 160 H0Z"} fill="url(#fill)" />
          <path
            d={curve(prior)}
            stroke="#9183ec"
            strokeDasharray="6 6"
            fill="none"
            strokeWidth="2.5"
          />
          <path
            d={curve(now)}
            stroke="var(--teal)"
            fill="none"
            strokeWidth="3"
          />
        </svg>
        {days.map((day, i) => (
          <button
            className="point"
            key={day}
            style={{ left: i * 25 + "%", top: (100 - now[i]) * 5 + "%" }}
            aria-label={day + " " + now[i] + "%, previous " + prior[i] + "%"}
          >
            <span>
              {day} · {now[i]}%<br />
              Prior · {prior[i]}%
            </span>
          </button>
        ))}
        <div className="days">
          {days.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Progress() {
  return (
    <section className="card">
      <div className="row">
        <h2>Task progress</h2>
        <span className="muted">128 tasks</span>
      </div>
      <div className="task-ring">
        <div>
          <b>75%</b>Completed
        </div>
      </div>
      <div className="legend space-y-2">
        {report.slice(4).map(([label, count], i) => (
          <div key={label} className="row">
            <span>
              <i className={["", "purple", "orange"][i]} />
              {i === 0 ? "Completed" : i === 2 ? "Pending" : label}
            </span>
            <strong>{count}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
