import { Heading, Export } from "@/components/ui";
import { report, date } from "@/features/demo";
export default function Reports() {
  return (
    <>
      <Heading
        title="Reports"
        description={"Synthetic workforce and task summary · " + date}
      >
        <Export />
      </Heading>
      <section className="card">
        <h2>Organization snapshot</h2>
        {report.map(([label, count]) => (
          <div className="entry justify-between" key={label}>
            {label}
            <strong>{count}</strong>
          </div>
        ))}
      </section>
    </>
  );
}
