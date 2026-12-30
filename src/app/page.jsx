"use client";
import { useState, useRef } from "react";
import s from "./home.module.css";

const sample = { 2: "Maya Chen", 4: "Eli Davis", 9: "Sam Patel" };
export default function Home() {
  const [guests, setGuests] = useState(sample);
  const [table, select] = useState(null);
  const dialog = useRef(null);
  function open(id) {
    select(id);
    dialog.current.showModal();
  }
  function update(e) {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get("guest")?.trim();
    if (!guests[table] && !name) return;
    setGuests({ ...guests, [table]: name });
    dialog.current.close();
  }
  const count = Object.values(guests).filter(Boolean).length;
  return (
    <div className={s.page}>
      <header>
        <strong>
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="7" y="2" width="22" height="17" rx="8" />
            <path d="M3 16h3v5h24v-5h3v9h-4v9h-4v-9H11v9H7v-9H3z" />
          </svg>
          Best Seat
        </strong>
        <nav>
          <a href="/auth/login">Log in</a>
          <a className={s.dark} href="/auth/signup">
            Sign up
          </a>
        </nav>
      </header>
      <section>
        <article>
          <h1>
            Every table
            <br />
            in sight.
          </h1>
          <p>
            Draw your dining room, take reservations online, and see who’s
            coming in for dinner.
          </p>
          <button
            className={s.dark}
            onClick={() =>
              open(
                Array.from({ length: 9 }, (_, i) => i + 1).find(
                  (i) => !guests[i],
                ) || 1,
              )
            }
          >
            Try the demo
          </button>
          <small>No account needed. Refresh to reset.</small>
        </article>
        <div className={s.plan}>
          <div className={s.title}>
            <b>Main dining room</b>
            <span>Tonight · 7:00 PM</span>
          </div>
          <div className={s.floor}>
            {Array.from({ length: 9 }, (_, i) => i + 1).map((id) => (
              <button
                key={id}
                aria-label={"Table " + id + ", " + (guests[id] || "available")}
                onClick={() => open(id)}
                className={guests[id] ? s.taken : ""}
              >
                <i />
                <i />
                <i />
                <i />
                <b>{id}</b>
              </button>
            ))}
          </div>
          <div className={s.legend}>
            <span>{9 - count} available</span>
            <span>{count} reserved</span>
            <button onClick={() => setGuests(sample)}>Reset demo</button>
          </div>
        </div>
      </section>
      <dialog
        onClose={() => select(null)}
        ref={dialog}
        aria-labelledby="demoTitle"
      >
        <form key={table} onSubmit={update}>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
          <small>Demo · Tonight at 7:00 PM</small>
          <h2 id="demoTitle">Table {table}</h2>
          {guests[table] ? (
            <p>Reserved for {guests[table]}</p>
          ) : (
            <label>
              Guest name
              <input
                name="guest"
                required
                pattern=".*\S.*"
                maxLength={48}
                placeholder="Alex Rivera"
              />
            </label>
          )}
          <button className={s.dark}>
            {guests[table] ? "Cancel reservation" : "Reserve table"}
          </button>
          <small>Sample reservations stay on this page.</small>
        </form>
      </dialog>
    </div>
  );
}
