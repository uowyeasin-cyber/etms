import { Heading, Avatar } from "@/components/ui";
import { activity, date } from "@/features/demo";
export default function Activity() {
  return (
    <>
      <Heading title="Recent activity" description={date} />
      <section className="card">
        {activity.map(([name, event, time]) => (
          <div key={time} className="entry">
            <Avatar name={name} />
            <div>
              <strong>{name}</strong> {event}
            </div>
            <time>{time}</time>
          </div>
        ))}
      </section>
    </>
  );
}
