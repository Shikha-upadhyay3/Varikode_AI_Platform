import "./whyVarikode.css";

const SITE = "https://www.varikode.com";

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const POINTS = [
  {
    text: "Set up in minutes. No coding required.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-4 12 12 0 0 1 11-5c0 3-1 8-5 11a22 22 0 0 1-4 2z" />
        <path d="M9 12H4s.5-3 2-4c1.5-1 5 0 5 0" />
        <path d="M12 15v5s3-.5 4-2c1-1.5 0-5 0-5" />
      </svg>
    ),
  },
  {
    text: "Works on any website with one embed code",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    text: "Every chat and lead in one dashboard",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M22 12h-6l-2 3h-4l-2-3H2" />
        <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
      </svg>
    ),
  },
  {
    text: "It’s free to start.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <circle cx="7" cy="7" r="1" />
      </svg>
    ),
  },
];

const LINKS = [
  ["Terms & Conditions", `${SITE}/terms-and-conditions`],
  ["Privacy Policy", `${SITE}/privacy-policy`],
  ["About Us", `${SITE}/about-us`],
  ["Contact Us", `${SITE}/contact-ecommerce-development`],
  ["FAQs", `${SITE}/shopify-development-agency-faqs`],
  ["Our Work", `${SITE}/portfolio`],
  ["Refund & Cancellation", `${SITE}/refund-and-cancellation-policy-varikode`],
];

function Mascot() {
  return (
    <svg className="wl-mascot" viewBox="0 0 110 100" aria-hidden="true">
      <path className="wl-heart" d="M84 22c-2-4-9-2-8 3 1 4 8 8 8 8s7-4 8-8c1-5-6-7-8-3z" />
      <path className="wl-heart wl-heart--sm" d="M100 8c-1.5-3-6.500-1.500-5.500 2 .8 3 5.500 6 5.500 6s4.700-3 5.500-6c1-3.500-4-5-5.500-2z" />
      <rect x="18" y="34" width="62" height="56" rx="18" fill="currentColor" />
      <circle cx="34" cy="34" r="7" fill="currentColor" />
      <circle cx="62" cy="32" r="7" fill="currentColor" />
      <circle cx="39" cy="56" r="7" fill="#fff" />
      <circle cx="59" cy="56" r="7" fill="#fff" />
      <circle cx="40" cy="57" r="3" fill="#1b1464" />
      <circle cx="60" cy="57" r="3" fill="#1b1464" />
      <path d="M41 71q8 8 16 0" stroke="#1b1464" strokeWidth="3.500" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function WhyVarikode() {
  return (
    <div className="wl">
      {/* ================= WHY YOU WILL LOVE ================= */}
      <section className="wl-why" id="why">
        <div className="wl-head">
          <h2>
            Why you will love <em>Varikode</em>
          </h2>
          <Mascot />
        </div>
        <p className="wl-sub">
          Varikode AI is the easiest way to give your website automated customer support. Add your business
          information, and Varikode AI builds an assistant that understands your business.
        </p>

        <div className="wl-points">
          {POINTS.map((p) => (
            <div className="wl-point" key={p.text}>
              <span className="wl-ico">{p.icon}</span>
              <span className="wl-point__text">{p.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="wl-foot">
        <nav className="wl-foot__links" aria-label="Footer">
          {LINKS.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ))}
        </nav>

        <p className="wl-foot__contact">
          <a href="mailto:info@varikode.com">info@varikode.com</a>
          <span>·</span>
          <a href="tel:+918707857268">+91 8707857268</a>
          <span>·</span>
          <span>Vikrant Khand 3/4, Gomtinagar, Lucknow 226010</span>
        </p>

        <p className="wl-foot__copy">© 2027 Varikode Technology. All rights reserved.</p>
      </footer>
    </div>
  );
}