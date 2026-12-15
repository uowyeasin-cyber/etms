import Link from "next/link";
import { Brand } from "@/components/ui";
import { ThemeButton } from "@/components/shell";
export default function Login() {
  return (
    <div className="login">
      <Brand />
      <section className="card space-y-5">
        <div className="row">
          <h1>Sign in</h1>
          <ThemeButton />
        </div>
        <p>Nexora Global Holdings · Synthetic demo</p>
        <label>
          Work email
          <input
            className="mt-2 w-full"
            disabled
            placeholder="alex@example.invalid"
          />
        </label>
        <label>
          Password
          <input
            className="mt-2 w-full"
            type="password"
            disabled
            placeholder="••••••••"
          />
        </label>
        <button className="button primary w-full" disabled>
          Sign in
        </button>
        <p>
          Preview only. Authentication is unavailable and no credentials are
          collected.
        </p>
        <Link className="accent" href="/">
          Open demo dashboard →
        </Link>
      </section>
    </div>
  );
}
