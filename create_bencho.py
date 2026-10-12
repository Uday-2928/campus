import os

os.makedirs('src/components/bencho', exist_ok=True)

canvas_toolbar_jsx = """import React, { useState } from "react";
import { Circle, Code, Frame, MousePointer2, Slash, Spline, Square, Star, Type } from "lucide-react";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hold = (e) => e.stopPropagation();

/* ══ 1 · canvas toolbar ═══════════════════════════════════
   A floating tool bar, the kind every canvas app grows. No
   title, no chip — it is a bar, and a bar is the whole
   component.

   The shape slot keeps whichever shape you last chose, so the
   bar teaches you your own habit instead of resetting to a
   default every time. That is the small thing these get wrong
   most often. */

const SHAPES = [
  { key: "rect", Icon: Square },
  { key: "oval", Icon: Circle },
  { key: "line", Icon: Slash },
  { key: "star", Icon: Star },
];

const TOOLS = [
  { key: "move", Icon: MousePointer2 },
  { key: "frame", Icon: Frame },
];

/* after the shape slot, still left of the divider: text is a
   thing you put ON the canvas, like a frame or a shape */
const PLACE = [
  { key: "text", Icon: Type },
];

/* right of the divider: the curve and the code, the two that
   are about paths and output rather than placing things. The
   hand went on 2026-09-26. */
const TAIL = [
  { key: "pen", Icon: Spline },
  { key: "code", Icon: Code },
];

/* ── the toolbar's two corners, and they are concentric ────
   The rail is 14 and the tools inside it are 10, which is the
   rail's radius less the 4px of padding between them — the
   rule that makes a corner hug what is inside it. So the knob
   sets the RAIL and the tools follow, and there is no setting
   where a square rail holds rounded tools. */
const BAR_CORNER = 15;
const BAR_MAX = 25;

export function CanvasToolbar({ corner = BAR_CORNER } = {}) {
  const [tool, setTool] = useState("move");
  const [shape, setShape] = useState(SHAPES[0]);
  const [open, setOpen] = useState(false);

  const pick = (s) => {
    setShape(s);
    setTool("shape");
    setOpen(false);
  };

  const Btn = ({ k, Icon }) => (
    <button
      className="bar-tool"
      data-on={tool === k}
      onClick={() => { setTool(k); }}
      onPointerDown={hold}
      aria-label={k}
    >
      <Icon size={17} strokeWidth={2} />
    </button>
  );

  return (
    <div
      className="bar-well bencho-scope"
      style={{
        "--bar-r": `${clamp(corner, 0, BAR_MAX)}px`,
        "--bar-tool-r": `${Math.max(0, clamp(corner, 0, BAR_MAX) - 4)}px`,
      }}
    >
      {open && (
        <div className="bar-flyout gpane">
          {SHAPES.map((s) => (
            <button
              key={s.key}
              className="bar-tool"
              data-on={shape.key === s.key}
              onClick={() => pick(s)}
              onPointerDown={hold}
              aria-label={s.key}
            >
              <s.Icon size={17} strokeWidth={2} />
            </button>
          ))}
        </div>
      )}

      <div className="bar-rail gpane">
        {TOOLS.map((t) => <Btn key={t.key} k={t.key} Icon={t.Icon} />)}

        {/* the shape slot: the face is the last shape used, the
            notch opens the rest */}
        <span className="bar-slot" data-on={tool === "shape"}>
          <button
            className="bar-tool"
            data-on={tool === "shape"}
            onClick={() => setTool("shape")}
            onPointerDown={hold}
            aria-label={shape.key}
          >
            <shape.Icon size={17} strokeWidth={2} />
          </button>
          <button
            className="bar-notch"
            data-open={open}
            onClick={() => { setOpen((o) => !o); }}
            onPointerDown={hold}
            aria-label="More shapes"
          />
        </span>

        {PLACE.map((t) => <Btn key={t.key} k={t.key} Icon={t.Icon} />)}

        <span className="bar-split" />
        {TAIL.map((t) => <Btn key={t.key} k={t.key} Icon={t.Icon} />)}
      </div>
    </div>
  );
}
"""

with open('src/components/bencho/CanvasToolbar.jsx', 'w', encoding='utf-8') as f:
    f.write(canvas_toolbar_jsx)


radial_menu_jsx = """import React, { useRef, useState } from "react";
import { Code, Frame, Plus, Slash, Spline, Square, Type } from "lucide-react";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hold = (e) => e.stopPropagation();

/* Pointer capture is best effort and must never be the thing
   that decides whether the rest of a handler runs. It throws
   for a pointer id the element does not own, and anything
   sequenced after it is then silently skipped. Arm state
   first, capture last, and swallow the failure. */
const grab = (e) => {
  try {
    e.currentTarget.setPointerCapture(e.pointerId);
  } catch {
    /* the gesture still works through ordinary bubbling */
  }
};

/* ══ 2 · radial, one gesture ══════════════════════════════
   The interesting part is not the fan. It is that opening,
   choosing and committing are the same gesture: press, drag
   toward what you want, let go. No second tap, no travel back
   to a menu that opened somewhere else.

   A plain tap still works and leaves it open, because not
   everyone will discover the drag — but the drag is the point,
   and once you have it you never tap again. */

/* Six, and the fan shows the first `count` of them. The order
   is the order they are dealt, so the ones that leave when the
   count comes down are the ones from the far end of the
   sweep. */
const ARC = [
  { key: "frame", label: "Frame", Icon: Frame },
  { key: "text", label: "Text", Icon: Type },
  { key: "shape", label: "Shape", Icon: Square },
  { key: "pen", label: "Pen", Icon: Spline },
  { key: "code", label: "Code", Icon: Code },
  { key: "line", label: "Line", Icon: Slash },
];

/* the count the geometry below was tuned at — see `reach` */
const DEALT = 5;

/* A half circle. It has to open up this far to pay for the
   options being both bigger and closer in: at 132 degrees,
   48px circles pulled to a 68px radius overlap each other by
   9px. Wider spread buys back the room the shorter radius
   took away. */
const SPREAD = 180;

/* The radius is set from the gap the buttons should leave each
   other, not picked by eye. Neighbours sit SPREAD/(n-1) apart,
   so the space between two 48px circles is the chord
   2·R·sin(step/2) minus their diameter. At 68 with a half
   circle that is 4px, and the fan still clears the 56px core
   by 16 and the well by 13. */
const RADIUS = 68;

export function RadialMenu({
  radius = RADIUS,
  spread = SPREAD,
  /* how far apart the options leave the core. At 0 the fan
     opens as one shape; the higher it goes the more it reads
     as items being dealt out one after another. */
  stagger = 28,
  /* how many of them are on the fan, 2..6 */
  count = DEALT,
} = {}) {
  const arc = ARC.slice(0, clamp(Math.round(count), 2, ARC.length));

  /* ── the radius holds the GAP, not the number ────────────
     RADIUS is derived from how much room two buttons should
     leave each other — the note above it does the arithmetic —
     and it was derived at five. Put six on the same arc and
     the step closes from 45 degrees to 36: the chord between
     two 48px circles falls to 42 and they overlap by six.

     So past five the fan opens outward by exactly what it
     takes to keep the chord it had. Below five it does not
     move at all: fewer options are further apart already, and
     pulling them in to keep the gap constant would crowd them
     onto the core.

     The knob still moves the radius at every count — this
     scales what it asks for rather than putting a floor under
     it, so there is no setting of the slider that does
     nothing. */
  const chordAt = (n) =>
    Math.sin((spread / (n - 1) / 2) * (Math.PI / 180));
  const reach = radius * Math.max(1, chordAt(DEALT) / chordAt(arc.length));
  const [open, setOpen] = useState(false);
  const [aim, setAim] = useState(null);
  /* The chosen label is still tracked and still not shown.
     It was printed under the fan as a caption, which is the
     kind of text a component adds when it does not trust its
     own feedback — the arc closing onto the option you picked
     already said it. Kept because the state IS the answer the
     component produces, and a consumer of this block wants it
     even though the demo does not print it. */
  const [, setChose] = useState(null);
  const root = useRef(null);
  const down = useRef(null);
  /* whether the fan was already open when this press began —
     a press always opens it, so without remembering the state
     beforehand there is no way to tell an opening tap from a
     closing one, and it could never be dismissed */
  const wasOpen = useRef(false);

  /* the fan sits above the button, centred on straight up */
  const angleOf = (i) =>
    -90 - spread / 2 + (spread / (arc.length - 1)) * i;

  const nearest = (dx, dy) => {
    const a = (Math.atan2(dy, dx) * 180) / Math.PI;
    let best = 0;
    let gap = 999;
    arc.forEach((_, i) => {
      /* shortest way round the circle, so -170 and 170 read as
         20 apart rather than 340 */
      const d = 180 - Math.abs(Math.abs(a - angleOf(i)) % 360 - 180);
      if (d < gap) { gap = d; best = i; }
    });
    return best;
  };

  const start = (e) => {
    e.stopPropagation();
    down.current = { x: e.clientX, y: e.clientY, moved: false };
    wasOpen.current = open;
    setOpen(true);
    setChose(null);
    grab(e);
  };

  const move = (e) => {
    const d = down.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    /* a press that has not travelled is still a tap */
    if (Math.hypot(dx, dy) < 14) { setAim(null); return; }
    d.moved = true;
    const next = nearest(dx, dy);
    /* one note each time the aim crosses onto a different
       option — the fan is chosen by direction, and this is
       what tells you the direction landed somewhere */
    setAim(next);
  };

  const end = () => {
    const d = down.current;
    down.current = null;
    if (d?.moved && aim !== null) {
      setChose(ARC[aim].label);
      setOpen(false);
    } else if (wasOpen.current) {
      /* a tap on an open fan puts it away */
      setOpen(false);
    }
    setAim(null);
  };

  return (
    <div className="fan-well bencho-scope" ref={root}>
      <div className="fan-arc" data-open={open}>
        {arc.map((o, i) => {
          const a = (angleOf(i) * Math.PI) / 180;
          return (
            <button
              key={o.key}
              className="fan-opt gpane"
              data-live={aim === i}
              style={{
                transform: open
                  ? `translate(${Math.cos(a) * reach}px, ${Math.sin(a) * reach}px)`
                  : "translate(0, 0) scale(0.4)",
                transitionDelay: `${open ? i * stagger : 0}ms`,
              }}
              onClick={() => { setChose(o.label); setOpen(false); }}
              onPointerDown={hold}
              aria-label={o.label}
            >
              {/* 19 in a 48px circle. 16 was a third of it and
                  read as a label on a button rather than as the
                  tool itself — these are the only thing on the
                  fan, the words underneath being a hover state. */}
              <o.Icon size={19} strokeWidth={2} />
              <i className="fan-label">{o.label}</i>
            </button>
          );
        })}
      </div>

      <button
        className="fan-core"
        data-open={open}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        aria-label={open ? "Close" : "Add"}
      >
        <Plus size={22} strokeWidth={2} />
      </button>

    </div>
  );
}
"""

with open('src/components/bencho/RadialMenu.jsx', 'w', encoding='utf-8') as f:
    f.write(radial_menu_jsx)


magnifying_dock_jsx = """import React, { useRef, useState } from "react";
import { Bookmark, Folder, House, Search, User } from "lucide-react";

const DOCK = [
  { key: "home", label: "Home", Icon: House },
  { key: "search", label: "Search", Icon: Search },
  { key: "files", label: "Files", Icon: Folder },
  { key: "saved", label: "Saved", Icon: Bookmark },
  { key: "you", label: "You", Icon: User },
];

/* ══ dock, distance based magnification ═══════════════════
   Scale falls off with distance from the cursor rather than
   applying only to the hovered item, which is what stops it
   reading as a row of buttons that happen to grow. */

export function MagnifyingDock({
  /* what the glyph under the cursor grows to */
  magnify = 1.32,
  /* how many neighbours either side feel it. This is the knob
     that decides whether the dock reads as a row of buttons
     that happen to grow or as a sheet being pushed up from
     underneath — at 0 it is the former, and no amount of
     magnification rescues it. */
  spread = 2,
  /* how far the nearest glyph rises out of the bar */
  lift = 8,
  /* the name that appears over whatever is under the cursor */
  labels = true,
} = {}) {
  const [hover, setHover] = useState(null);
  const [active, setActive] = useState(DOCK[0].key);

  /* ── THE BAR READS THE POINTER, THE ITEMS DO NOT ─────────
     Each item used to carry its own onMouseEnter, which fails
     on a touch screen twice over. A mouse event is the smaller
     half of it — the real problem is that a touch is captured
     to whatever it started on, so sliding a finger along the
     dock keeps sending every event to the first icon you
     landed on and nothing else ever learns the finger arrived.

     One handler on the bar, and the index comes from where the
     pointer is: the nearest item centre to the pointer's x.
     Measured rather than derived from the index, because the
     items are not all the same width once one of them is
     magnified — the geometry moves as you sweep, which is
     exactly what makes a dock a dock, and an arithmetic guess
     would lag it. */
  const bar = useRef(null);
  const down = useRef(false);
  /* set when a finger has already chosen on lift, so the click
     the browser sends afterwards — aimed at whichever item the
     touch STARTED on, which is not the one it ended over — does
     not undo the choice. A mouse never sets it. */
  const chose = useRef(false);

  const at = (clientX) => {
    const items = bar.current?.querySelectorAll(".gdock-item");
    if (!items?.length) return null;
    let best = 0;
    let gap = Infinity;
    items.forEach((el, i) => {
      const b = el.getBoundingClientRect();
      const d = Math.abs(clientX - (b.left + b.width / 2));
      if (d < gap) { gap = d; best = i; }
    });
    return best;
  };

  /* Crossing onto a glyph, not hovering one: a sound on hover
     fires on every pixel of a sweep. Quiet, floored, and
     pitched by position so running along the dock is a scale. */
  const to = (i) => {
    setHover((_was) => {
      return i;
    });
  };

  const track = (e) => {
    /* a mouse magnifies on hover, the way it always did; a
       finger has to be down, or the bar would answer a scroll
       passing over it */
    if (e.pointerType !== "mouse" && !down.current) return;
    to(at(e.clientX));
  };

  return (
    <nav
      className="gdock bencho-scope"
      aria-label="Dock"
      ref={bar}
      /* ── CAPTURE PHASE, and no pointer capture ───────────
         Two different things with confusingly similar names.

         The phase is capture because each item stops
         pointerdown propagating — it has to, or the wall card
         behind it treats a press on the dock as a press on the
         card. Bubbling handlers here never ran: measured, the
         magnification sat on item 0 through a full sweep.
         Capture runs top-down, before the child can stop it.

         What this does NOT do is call setPointerCapture. The
         touch is already captured to the item it began on
         whether we ask or not, and those events reach here
         with their real coordinates, which is all this needs.
         Capturing on the bar as well would retarget the click
         and take it from the item — breaking the mouse to fix
         the finger. */
      onPointerDownCapture={(e) => {
        down.current = true;
        /* ── disarmed HERE, not by the click ────────────────
           `chose` used to be cleared by the click it was meant
           to swallow, which assumes a click always follows a
           touch. It does not: a finger that lands on one item
           and lifts over another is a drag, and a browser is
           entitled to send no click at all. Measured — the flag
           stayed armed and ate the next real mouse click, so
           the dock ignored the first thing you pressed after
           any touch sweep. Cleared at the start of the next
           gesture instead, which is true whatever the browser
           decided to do with the last one. */
        chose.current = false;
        to(at(e.clientX));
      }}
      onPointerMoveCapture={track}
      /* ── and the touch has to CHOOSE something ────────────
         With the bar holding the capture the button underneath
         never gets its click, so the lift is where a finger
         picks: whichever item it came to rest over. A mouse is
         untouched by this — it still clicks the button. */
      onPointerUpCapture={(e) => {
        if (down.current && e.pointerType !== "mouse") {
          const i = at(e.clientX);
          if (i !== null) {
            chose.current = true;
            if (DOCK[i].key !== active) {
              setActive(DOCK[i].key);
            }
          }
        }
        down.current = false;
        if (e.pointerType !== "mouse") to(null);
      }}
      onPointerCancelCapture={() => { down.current = false; to(null); }}
      onPointerLeave={() => { if (!down.current) to(null); }}
    >
      {DOCK.map(({ key, label, Icon }, i) => {
        const d = hover === null ? 99 : Math.abs(i - hover);
        /* A raised cosine over the reach, rather than the three
           hand-picked steps this used to carry. Those could not
           be made adjustable without also picking every
           intermediate value by hand, and a curve is what the
           effect was always imitating: 1 under the cursor,
           easing to 0 at the edge of the reach, and flat zero
           past it. */
        const f =
          d > spread ? 0 : (1 + Math.cos((Math.PI * d) / (spread + 1))) / 2;
        const scale = 1 + (magnify - 1) * f;
        return (
          <button
            key={key}
            className="gdock-item"
            aria-label={label}
            aria-current={active === key ? "page" : undefined}
            data-near={d <= 1 ? d : undefined}
            data-active={active === key}
            /* Crossing onto a glyph, not hovering one: a sound
               on hover fires on every pixel of a mouse sweep.
               Quiet, floored, and pitched by position so
               running along the dock is a scale. */
            onClick={() => {
              /* the lift already chose — see `chose` */
              if (chose.current) return;
              setActive(key);
            }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            {/* the glyph magnifies, not the button. Scaling the
                whole item dragged the dot and the label along
                with it — the label ended up 15px further from
                the bar purely as a side effect of the zoom. */}
            <span
              className="gdock-glyph"
              style={{ transform: `translateY(${-lift * f}px) scale(${scale})` }}
            >
              <Icon size={20} strokeWidth={2} />
            </span>
            <span className="gdock-dot" data-on={active === key} />
            {labels && (
              <span className="gdock-tip" data-on={hover === i}>{label}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
"""

with open('src/components/bencho/MagnifyingDock.jsx', 'w', encoding='utf-8') as f:
    f.write(magnifying_dock_jsx)

create_menu_jsx = """import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Folder, Grid2x2, Plus, Table2 } from "lucide-react";

/* ══ Liquid ═══════════════════════════════════════════════
   Three metaball studies: a toggle, a reorderable list, and
   a create menu.

   RECONSTRUCTED. The original file was destroyed; this is
   rebuilt against the surviving stylesheet, which specifies
   the geometry, the layering and the timing exactly. The
   behaviour matches what index.css and the catalog demos
   require. The original's internal reasoning is not
   recoverable and is not reproduced here.

   ── the shared constraint ───────────────────────────────
   Everything on a filtered layer must be OPAQUE. The goo
   filter thresholds alpha, so a translucent fill under it
   disappears. That is why each of these has two layers: an
   opaque blob layer that carries the filter, and an unfiltered
   layer above it carrying the text — antialiased type would
   be eaten by the same threshold. */

/* ── inlined from lab/motionkit ──────────────────────── */
/* ══ liquid ═══════════════════════════════════════════════
   Shared parts for the Framer Motion layer: one spring, one
   goo filter, one velocity→skew binding.

   ── why the filter is a hook ────────────────────────────
   The filter is embedded in each component's own return, but
   its id CANNOT be a literal. Every block here renders twice
   at once — once in the wall card, once in the detail overlay
   — and duplicate SVG ids do not scope, they collide: the
   second instance silently steals the first one's filter.
   useId() gives each mount its own name.

   ── what the goo can and cannot do ──────────────────────
   This is feGaussianBlur + feColorMatrix, not a shader. The
   matrix multiplies alpha by `cut` and subtracts half of it,
   so alpha below 0.5 lands on zero and everything above 0.536
   is fully opaque. That hard edge is what fuses nearby shapes
   into one blob — and it is also why this must never touch
   text: glyph antialiasing lives entirely below 0.5, so type
   under this filter loses its edges and then itself. */

/* the elastic, as specified: ζ = 14 / (2·√(220·0.5)) ≈ 0.67,
   so it overshoots about 6% before it settles. A deliberate
   bounce, not a wobble. */
const LIQUID = {
  type: "spring",
  stiffness: 220,
  damping: 14,
  mass: 0.5,
};

/* Non-drag blocks reuse the same feel without the overshoot,
   so a toggle does not bounce like a dragged card. */
/* ── the same liquid, without the overshoot ────────────────
   For shapes whose corner radius is animating: a spring that
   passes its target drags the radius past it too, and corners
   that dip under and come back read as a wobble rather than
   as a bounce.

   NOT just LIQUID with more damping, which is what this was.
   Raising damping alone to 30 against the same stiffness put
   ζ at 1.43 — comfortably overdamped, so it stopped
   overshooting by creeping: about 470ms to settle, against
   LIQUID's 290ms. It read as slow because it was.

   Stiffness comes up with the damping instead, which holds ζ
   at 1.03 — no overshoot, and it lands in about 180ms. */
const LIQUID_STILL = { ...LIQUID, stiffness: 420, damping: 30 };

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ══ 3 · Create ═══════════════════════════════════════════
   One shape, and no filter on it — the other studies fuse two
   or more shapes, this has exactly one, so a blur could only
   damage it. The liquid here is entirely in the timing: the
   press sinks, and the spread starts while the sink is still
   running so there is never a still frame.

   The pill's width is measured from its own label and written
   back as --pill-w, so the label can change without the shape
   jumping. */

const ITEMS = [
  { icon: FileText, label: "Document" },
  { icon: Table2, label: "Spreadsheet" },
  { icon: Grid2x2, label: "Board" },
  { icon: Folder, label: "Folder" },
];

/* ── the menu's corners, and there are three ───────────────
   The panel is 28, the rows inside it are cut to 28 less the
   10px inset — concentric, which is what makes a row look like
   it belongs in the panel rather than merely sitting in one —
   and the shut pill is a 38px button, so 19 is round for it.

   One knob moves all three because they are one relationship:
   turn it down and the panel, the pill and the rows square off
   together. Each is capped at half its own height, past which
   a bigger number draws the same shape. */
const CRT_CORNER = 28;
const CRT_MAX = 40;

export function CreateMenu({ corner = CRT_CORNER } = {}) {
  const [open, setOpen] = useState(false);
  const [sink, setSink] = useState(false);

  const panel = useRef(null);
  const say = useRef(null);
  const beat = useRef(0);

  const [sayW, setSayW] = useState(96);
  /* ── MEASURE TWICE: ONCE NOW, ONCE THE FONT IS REAL ────────
     .crt-say clips whatever it cannot fit, so this width being
     even slightly short takes the right edge off the last
     letter — and it was short two different ways.

     The rounding: offsetWidth is an integer and the label is
     not. "Create" measures 42.46 and comes back 42. The +1 is
     the fix; the error is always under a pixel so a pixel
     always covers it, and the pill is centred on the label so
     the spare costs nothing.

     The race, which is the one that made it intermittent: a
     layout effect runs before a webfont has swapped in, so on
     a cold cache this measured "Create" in the FALLBACK face
     and then froze that number for good. Warm cache measured
     Inter and looked fine — same code, different result, which
     is why it only cut the word sometimes. So measure again
     when the fonts are actually ready. */
  useLayoutEffect(() => {
    const el = say.current;
    if (!el) return;
    let live = true;
    const measure = () => { if (live) setSayW(el.offsetWidth + 1); };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    return () => { live = false; };
  }, []);

  useEffect(() => () => {
    window.clearTimeout(beat.current);
  }, []);

  /* No close button and no title bar — anywhere but the menu
     puts it away. Registered only while it is open, and in an
     effect, so the very press that opened it cannot close it
     on the same click. */
  useEffect(() => {
    if (!open) return;
    const away = (e) => {
      /* ── a press by SOMEBODY, not by the page ─────────────
         This listens on the document, so it hears every press
         anywhere — including the ones other components'
         demonstrations dispatch at themselves. One component
         performing is harmless; several at once are not. On a
         page showing six of them side by side this menu was
         opened by its own demonstration and then slammed shut
         a moment later by a neighbour's, and the rest of its
         script went on clicking a row that was no longer
         there.

         "Anywhere but the menu puts it away" was always about
         a person reaching past it. A scripted press on another
         component is not somebody deciding to leave. */
      if (!e.isTrusted) return;
      /* ── ASK THE VISIBLE BOX, NOT THE RESERVED ONE ───────
         This used to be panel.current.contains(target), and
         `panel` is the STAGE — the square this block reserves
         so that opening the menu does not resize the card
         under it. The stage is 305x305; the menu it holds is
         265x208. Everything in between is stage, so every
         press in it counted as a press on the menu and did
         nothing: measured at 48px of dead ground above the
         panel and 49 below, which is why closing it meant
         clicking well clear of the block rather than just off
         the menu.

         Hit-tested against the panel's own rectangle instead.
         Geometry rather than containment, because the thing
         that must be hit is smaller than the element the ref
         points at and there is no node covering only it — the
         liquid body is painted, not laid out.

         The rect is read per press rather than kept, since it
         is a different size on every frame of the open. */
      const box = panel.current
        ?.querySelector(".crt-panel")
        ?.getBoundingClientRect();
      const on =
        !!box &&
        e.clientX >= box.left && e.clientX <= box.right &&
        e.clientY >= box.top && e.clientY <= box.bottom;
      if (!on) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const press = () => {
    setSink(true);
    window.clearTimeout(beat.current);
    /* 60ms handoff against a 120ms sink: the spread begins
       while the press is still running. It was 95, which is
       most of the sink — long enough to read as a pause before
       anything opened. */
    beat.current = window.setTimeout(() => {
      setSink(false);
      setOpen(true);
    }, 60);
  };

  /* glyph + gap + label + the padding either side */
  const pillW = 18 + 8 + sayW + 34;

  /* the two the animation needs as NUMBERS — Framer writes
     borderRadius inline, so it cannot read a css variable */
  const panelR = clamp(corner, 0, CRT_MAX);
  const shutR = Math.min(19, panelR * (19 / CRT_CORNER));

  return (
    <motion.div
      className="crt-stage bencho-scope"
      data-open={open || undefined}
      data-sink={sink || undefined}
      ref={panel}
      style={{
        "--pill-w": `${pillW}px`,
        "--crt-r": `${clamp(corner, 0, CRT_MAX)}px`,
        /* the shut pill is 38 tall, so 19 is as round as it goes */
        "--crt-shut-r": `${Math.min(19, clamp(corner, 0, CRT_MAX) * (19 / CRT_CORNER)).toFixed(2)}px`,
        /* concentric: the panel's corner less its 10px inset,
           and no rounder than the 34px row's own half */
        "--crt-row-r": `${Math.min(17, Math.max(0, clamp(corner, 0, CRT_MAX) - 10)).toFixed(2)}px`,
      }}
    >
      <div className="crt-blobs" aria-hidden="true">
        {/* LIQUID_STILL, not LIQUID. A spring past the target
            takes the corner radius with it — the corners dip
            under 28 and come back, which is a wobble, not a
            bounce. This is the one shape here that must not
            overshoot. */}
        <motion.div
          className="crt-body"
          animate={{
            width: open ? 212 : pillW,
            height: open ? 166 : 38,
            /* ── from the knob, not from two literals ──────
               Framer writes this inline every frame, so the
               stylesheet's `var(--r)` on .crt-body never gets
               a look in — the CSS variables set on the stage
               reach the ROWS, and this shape has to be told
               separately. Same two numbers the vars carry:
               the panel's own corner, and a 38px pill's half
               when it is shut. */
            borderRadius: open ? panelR : shutR,
          }}
          transition={LIQUID_STILL}
        />
      </div>

      <button className="crt-pill" onClick={press} aria-expanded={open}>
        <span className="crt-glyph" aria-hidden="true">
          <Plus size={16} strokeWidth={2} />
        </span>
        <span className="crt-say" style={{ width: sayW || undefined }}>
          <span ref={say}>Create</span>
        </span>
      </button>

      <div className="crt-panel">
        {/* each row lights its own wash — see .crt-item button::before;
            nothing travels between them */}
        <ul className="crt-menu">
          {ITEMS.map((it, i) => (
            <li
              className="crt-item"
              key={it.label}
              /* tightened with the shell. The last row used to
                 start at 162ms — after a box that now finishes
                 in 180 — so the menu kept arriving for half a
                 second after it had opened. */
              style={{ transitionDelay: open ? `${30 + i * 22}ms` : "0ms" }}
            >
              <button
                onClick={() => { setOpen(false); }}
              >
                <it.icon size={15} strokeWidth={2} />
                {it.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
"""

with open('src/components/bencho/CreateMenu.jsx', 'w', encoding='utf-8') as f:
    f.write(create_menu_jsx)

# We will write out the CSS mappings to a file and append it to src/index.css
css_vars = """
/* -----------------------------------------------------------
 * Bencho Component Styles & Mappings
 * Scoped to .bencho-scope to avoid global leakage.
 * Maps Bencho tokens to CampusPilot existing vars/values.
 * ----------------------------------------------------------- */

.bencho-scope {
  --bar-gap: 4px;
  --bar-pad: 6px;
  --bar-slot: 38px;
  --deck-r: 20px;
  --depth: 0;
  --fill-on: #ffffff;
  --fill-on-rgb: 255, 255, 255;
  --fill-slab: var(--text-primary);
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  --font-ui: inherit;
  --g-blur: 12px;
  --g-bright: 100%;
  --g-edge-far: 0.6;
  --g-edge-hi: 0.5;
  --g-edge-lo: 0.2;
  --g-lift: 0.1;
  --g-sat: 150%;
  --g-shadow: none;
  --g-spec: 0.2;
  --ink: var(--text-primary);
  --ink-2: var(--text-secondary);
  --ink-4: var(--text-muted);
  --ink-rgb: 15, 23, 42;
  --inlay: rgba(15, 23, 42, 0.05);
  --nod-r: 20px;
  --on-ink: #ffffff;
  --pane: rgba(255, 255, 255, 0.6);
  --pane-edge: var(--border-card);
  --pane-thumb: #cbd5e1;
  --pick: var(--primary);
  --pull: 0;
  --shadow-rgb: 15, 23, 42;
  --try-edge: transparent;
  --board: var(--bg-main);
}
"""

with open('src/components/bencho/bencho.css', 'w', encoding='utf-8') as f:
    f.write(css_vars)
