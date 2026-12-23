export async function makeCard(note: string): Promise<File> {
  await document.fonts.ready;
  const family = getComputedStyle(document.querySelector("blockquote")!).fontFamily;
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1920;
  const x = c.getContext("2d")!;
  x.fillStyle = "#1f2a5c";
  x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "#ffd66b";
  x.beginPath();
  x.roundRect(80, 420, 920, 1000, 56);
  x.fill();

  x.textAlign = "center";
  x.fillStyle = "#fff";
  x.font = `700 58px ${family}`;
  x.fillText("A stranger left this for me", 540, 320);

  x.fillStyle = "#141833";
  x.font = `700 76px ${family}`;
  const lines: string[] = [];
  let line = "";
  for (const word of `“${note}”`.split(" ")) {
    // break very long words so they stay inside the card
    for (const part of word.match(/.{1,16}/g) ?? []) {
      const next = line ? `${line} ${part}` : part;
      if (line && x.measureText(next).width > 780) {
        lines.push(line);
        line = part;
      } else line = next;
    }
  }
  lines.push(line);
  const top = 920 - ((lines.length - 1) * 100) / 2;
  lines.forEach((l, i) => x.fillText(l, 540, top + i * 100));

  x.fillStyle = "#fff";
  x.font = `700 48px ${family}`;
  x.fillText("Pass It to 2027", 540, 1570);
  x.font = `400 40px ${family}`;
  x.fillText(`Get yours at ${location.host}`, 540, 1645);

  const blob = await new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no()), "image/png"));
  return new File([blob], "pass-it-to-2027.png", { type: "image/png" });
}
