"use client";
import { useState } from "react";
import { Avatar, Heading } from "@/components/ui";
import { staff, tasks, date } from "./demo";
const lists = {
  Employees: {
    columns: ["Employee", "Role", "Department"],
    rows: staff.map(([name, team, role]) => [name, role, team]),
  },
  Attendance: {
    columns: ["Employee", "Department", "Check-in", "Status"],
    rows: staff.map(([name, team, , time, status]) => [
      name,
      team,
      time,
      status,
    ]),
  },
  Tasks: {
    columns: ["Task", "Owner", "Due", "Priority", "Status"],
    rows: tasks,
  },
};
export default function Records({ title }: { title: keyof typeof lists }) {
  const { columns, rows } = lists[title];
  const [query, search] = useState("");
  const [filter, select] = useState("");
  const choices = Array.from(new Set(rows.map((row) => row.at(-1))));
  const visible = rows.filter(
    (row) =>
      (!filter || row.at(-1) === filter) &&
      row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <Heading
        title={title}
        description={"Read-only sample records · " + date}
      />
      <section className="card">
        <div className="flex gap-3 flex-wrap items-center mb-5">
          <input
            type="search"
            aria-label={"Search " + title}
            placeholder={"Search " + title.toLowerCase() + "…"}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <select
            aria-label={"Filter by " + columns.at(-1)}
            value={filter}
            onChange={(e) => select(e.target.value)}
          >
            <option value="">
              All {title === "Employees" ? "departments" : "statuses"}
            </option>
            {choices.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <span className="muted ml-auto" role="status">
            {visible.length} of {rows.length} records
          </span>
        </div>
        <div className="overflow-x-auto">
          <table aria-label={title}>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th scope="col" key={c}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={columns[i]}>
                      {i === 0 ? (
                        <strong className="flex items-center gap-3">
                          {title !== "Tasks" && <Avatar name={cell} />}
                          {cell}
                        </strong>
                      ) : columns[i] === "Status" ? (
                        <span className="badge" data-status={cell}>
                          {cell}
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!visible.length && (
          <p className="p-6 text-center">
            No matching records. Try a different search or filter.
          </p>
        )}
      </section>
    </>
  );
}
