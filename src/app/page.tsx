import {
  Users,
  CalendarCheck,
  Clock3,
  CircleCheckBig,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import Link from "next/link";
import { Heading, Export, Avatar, View } from "@/components/ui";
import { Attendance, Progress } from "@/features/charts";
import { date, activity, tasks } from "@/features/demo";

const stats = [
  [
    "Total employees",
    "128",
    Users,
    "#526bea",
    "+6.7%",
    "employees",
    "0,31 10,24 20,26 30,14 40,19 50,13 60,15 70,5 80,8 90,1",
  ],
  [
    "Attendance",
    "93.75%",
    CalendarCheck,
    "#0ca68c",
    "+4.7 pp",
    "attendance",
    "0,30 10,19 20,24 30,20 40,9 50,16 60,12 70,14 80,4 90,7",
  ],
  [
    "Pending tasks",
    "8",
    Clock3,
    "#ed9328",
    "-20%",
    "tasks",
    "0,4 10,14 20,10 30,17 40,13 50,25 60,20 70,28 80,23 90,30",
  ],
  [
    "Completed tasks",
    "96",
    CircleCheckBig,
    "#8862db",
    "+14.3%",
    "tasks",
    "0,32 10,27 20,29 30,17 40,22 50,18 60,8 70,12 80,6 90,2",
  ],
] as const;
export default function Home() {
  return (
    <>
      <Heading
        title="Dashboard overview"
        description="Welcome back, Alex. Here’s your team at a glance."
      >
        <div className="flex items-center gap-3 flex-wrap">
          <span className="button">
            <CalendarDays size={16} />
            {date}
          </span>
          <Export />
        </div>
      </Heading>
      <div className="stats">
        {stats.map(([label, value, Icon, color, change, page, line], i) => (
          <Link href={"/" + page} key={label} className="card metric">
            <div className="flex items-center gap-3">
              <span
                className="tile"
                style={{ color, background: color + "19" }}
              >
                <Icon size={20} />
              </span>
              {label}
            </div>
            <div className="row my-3">
              <b>{value}</b>
              <svg width="84" height="36" viewBox="0 0 90 40" aria-hidden>
                <defs>
                  <linearGradient id={"s" + i} x2="0" y2="1">
                    <stop stopColor={color} stopOpacity=".24" />
                    <stop offset="1" stopColor={color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon
                  points={"0,40 " + line + " 90,40"}
                  fill={"url(#s" + i + ")"}
                />
                <polyline
                  points={line}
                  fill="none"
                  stroke={color}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex gap-2 items-center text-xs">
              <span className="change">
                {i === 2 ? (
                  <ArrowDownRight size={14} />
                ) : (
                  <ArrowUpRight size={14} />
                )}
                {change}
              </span>
              vs last week
            </div>
          </Link>
        ))}
      </div>
      <div className="panels">
        <Attendance />
        <Progress />
      </div>
      <div className="panels">
        <section className="card">
          <div className="row mb-3">
            <h2>Recent activity</h2>
            <View href="/activity" />
          </div>
          {activity.slice(0, 4).map(([name, event, time]) => (
            <div key={time} className="entry">
              <Avatar name={name} />
              <div>
                <strong>{name}</strong> {event}
              </div>
              <time>{time}</time>
            </div>
          ))}
        </section>
        <section className="card">
          <div className="row mb-3">
            <h2>Upcoming tasks</h2>
            <View href="/tasks" />
          </div>
          {tasks.slice(0, 4).map(([title, , due]) => (
            <div className="entry" key={title}>
              <Clock3 size={16} />
              <strong>{title}</strong>
              <time>{due}</time>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
