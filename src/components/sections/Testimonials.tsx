const CARDS = [
  {
    quote:
      "They don't decorate a brand. They give it a pulse — then dare you to look away.",
    name: "Marta Ven",
    role: "HEAD OF BRAND",
    img: "t1.jpg",
    rot: "-3",
    cls: "self-start",
    dark: false,
  },
  {
    quote:
      "The breakthrough moment tested at three times the engagement of anything we'd shipped. Restraint that pays.",
    name: "Elias Roth",
    role: "CHIEF MARKETING OFFICER",
    img: "t2.jpg",
    rot: "2.4",
    cls: "self-end",
    dark: true,
  },
  {
    quote:
      "Six hands, one nervous system. The most decisive studio we've ever worked with.",
    name: "Naomi Clarke",
    role: "CREATIVE DIRECTOR",
    img: "t3.jpg",
    rot: "-1.8",
    cls: "self-center",
    dark: false,
  },
  {
    quote:
      "We briefed a website. They handed back a moment our audience still talks about.",
    name: "Theo Marsh",
    role: "FOUNDER, ATELIER NORD",
    img: "t4.jpg",
    rot: "3",
    cls: "self-start",
    dark: true,
  },
  {
    quote:
      "Every deliverable felt considered to the millimeter. Nothing loud, nothing wasted.",
    name: "Lena Aoki",
    role: "VP, PRODUCT DESIGN",
    img: "t5.jpg",
    rot: "-2.6",
    cls: "self-end",
    dark: false,
  },
  {
    quote:
      "The kind of studio you keep on speed dial and never put out to pitch again.",
    name: "Priya Nadar",
    role: "GLOBAL BRAND LEAD",
    img: "t6.jpg",
    rot: "1.6",
    cls: "self-center",
    dark: true,
    orange: true,
  },
];

const BASE =
  "https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      data-screen-label="Testimonials"
      className="overflow-hidden"
      style={{
        background: "#EAE5E0",
        color: "#17140F",
        padding: "22vh 6vw 24vh",
      }}
    >
      <div className="flex items-baseline justify-between mb-[4vh]">
        <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.5 }}>
          IN THEIR WORDS
        </span>
        <span className="font-serif italic text-[15px]" style={{ opacity: 0.45 }}>
          03 accounts
        </span>
      </div>
      <div
        className="font-serif mb-[14vh]"
        style={{
          fontSize: "clamp(30px, 4.6vw, 76px)",
          lineHeight: 1.06,
          maxWidth: "15ch",
        }}
      >
        The room goes <span className="italic">quiet.</span>
      </div>
      <div className="flex flex-col" style={{ gap: "12vh" }}>
        {CARDS.map((card, i) => (
          <div
            key={i}
            className={`tCard ${card.cls}`}
            data-rot={card.rot}
            style={{
              width: "min(560px, 88vw)",
              background: card.orange
                ? "#F97316"
                : card.dark
                ? "#0B0A08"
                : "#F4F0EA",
              color: card.orange ? "#17140F" : card.dark ? "#EDE7DC" : "#17140F",
              borderRadius: 4,
              padding: "5vh 3.5vw",
              boxShadow: card.dark
                ? "0 40px 80px -30px rgba(0,0,0,0.6)"
                : card.orange
                ? "0 40px 80px -30px rgba(120,70,20,0.45)"
                : "0 40px 80px -30px rgba(60,50,40,0.4)",
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <p
              className="font-serif m-0"
              style={{
                fontSize: "clamp(20px, 2.2vw, 32px)",
                lineHeight: 1.4,
              }}
            >
              {card.quote}
            </p>
            <div className="flex items-center gap-[18px]">
              <img
                id={`t${i + 1}`}
                src={`${BASE}${card.img}`}
                alt=""
                className="block flex-shrink-0"
                style={{
                  width: 56,
                  height: 56,
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
              />
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold tracking-[0.04em]">
                  {card.name}
                </span>
                <span className="text-[10px] tracking-[0.24em]" style={{ opacity: card.orange ? 0.6 : 0.55 }}>
                  {card.role}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
