"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { makeCard } from "@/lib/card";

type Note = { id: string; text: string };

export default function Home() {
  const [text, setText] = useState("");
  const [note, setNote] = useState<Note | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      setNote(JSON.parse(localStorage.getItem("note") ?? "null"));
    } catch {}
  }, []);

  async function send() {
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (data.error) setMessage(data.error);
      else if (data.support)
        setMessage(
          "It sounds like things are really heavy. You matter. Please talk to someone you trust today. If you are in danger now, call 112.",
        );
      else if (data.note) {
        setNote(data.note);
        try {
          localStorage.setItem("note", JSON.stringify(data.note));
        } catch {}
      } else setMessage("Your note is saved. There is no stranger's note yet.");
    } catch {
      setMessage("Couldn't send. Check your connection and try again.");
    }
    setBusy(false);
  }

  function download(file: File) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMessage("Image saved. Post it on your story or feed.");
  }

  async function share() {
    try {
      const file = await makeCard(note!.text);
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          text: `Get a note from a stranger: ${location.origin}`,
        });
      } else download(file);
    } catch (e) {
      if ((e as Error)?.name !== "AbortError")
        setMessage("Couldn't share. Try Save image.");
    }
  }

  function postOnX() {
    const text = `A stranger left this for me: “${note!.text}”`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(location.origin)}`,
      "_blank",
      "noopener",
    );
  }

  async function report() {
    const res = await fetch(`/api/notes/${note!.id}/report`, {
      method: "POST",
    });
    setMessage(
      res.ok ? "Reported. Thank you." : "Couldn't report that. Try again.",
    );
  }

  return (
    <main>
      <p className="brand">Pass It to 2027</p>
      {note ? (
        <>
          <h1>A stranger left this for you</h1>
          <blockquote>“{note.text}”</blockquote>
          <button onClick={share}>Share my card</button>
          <button
            className="ghost"
            onClick={async () => download(await makeCard(note.text))}
          >
            Save image
          </button>
          <button className="ghost" onClick={postOnX}>
            Post on X
          </button>
          <button
            className="ghost"
            onClick={() => {
              setNote(null);
              setText("");
              setMessage("");
              try {
                localStorage.removeItem("note");
              } catch {}
            }}
          >
            Leave another line
          </button>
          <button className="link" onClick={report}>
            Report this note
          </button>
        </>
      ) : (
        <>
          <h1>Leave something for a stranger going into 2027</h1>
          <p>
            Write one line of advice or encouragement. Then you get one back.
          </p>
          <label htmlFor="line">Your line</label>
          <textarea
            id="line"
            maxLength={240}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="The thing you wish someone told you this year…"
          />
          <small>
            {text.length} / 240. Anonymous. No names, links or phone numbers.
          </small>
          <button onClick={send} disabled={busy || !text.trim()}>
            {busy ? "Passing it on…" : "Pass it on"}
          </button>
        </>
      )}
      <p role="status">{message}</p>
      <Link className="btn" href="/wall">
        See the wall
      </Link>
    </main>
  );
}
