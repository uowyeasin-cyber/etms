import { Heading, Avatar } from "@/components/ui";
import { ThemeButton } from "@/components/shell";
export default function Settings() {
  return (
    <>
      <Heading
        title="Settings"
        description="Preview workspace preferences. Changes reset on reload."
      />
      <section className="card space-y-5">
        <h2>Demo profile</h2>
        <div className="flex items-center gap-3">
          <Avatar name="Alex Morgan" />
          Alex Morgan · Nexora Global Holdings
        </div>
        <h2>Appearance</h2>
        <ThemeButton label />
      </section>
    </>
  );
}
