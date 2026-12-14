import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CheckIcon } from "../../components/AppIcons";
import "../../styles/send-success.css";

const dots = [
  { top: "2%", left: "48%", color: "#e0457b", size: 6 },
  { top: "14%", left: "14%", color: "#f5b301", size: 5 },
  { top: "18%", left: "88%", color: "#3b82f6", size: 5 },
  { top: "52%", left: "4%", color: "#f5b301", size: 6 },
  { top: "60%", left: "96%", color: "#e0457b", size: 5 },
  { top: "92%", left: "22%", color: "#3b82f6", size: 5 },
  { top: "90%", left: "78%", color: "#f5b301", size: 6 },
];

function formatDate(iso) {
  const d = new Date(iso);
  const day = d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const time = d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${day} • ${time}`;
}

function SendSuccess() {
  const pageRef = useRef(null);
  const navigate = useNavigate();
  const { state } = useLocation();

  // fallbacks so the page still works if opened directly
  const {
    name = "Godwin Ade",
    amount = 20000,
    reference = "ETHLY2507281030",
    date = new Date().toISOString(),
  } = state ?? {};

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".ss-circle", { scale: 0, duration: 0.6, ease: "back.out(1.8)" })
        .from(".ss-check", { scale: 0.4, opacity: 0, duration: 0.3 }, "-=0.2")
        .from(
          ".ss-dot",
          { scale: 0, opacity: 0, duration: 0.4, stagger: 0.05 },
          "-=0.3",
        )
        .from(
          ".ss-title, .ss-sub",
          { y: 16, opacity: 0, duration: 0.5, stagger: 0.1 },
          "-=0.2",
        )
        .from(".ss-card", { y: 24, opacity: 0, duration: 0.5 }, "-=0.2")
        .from(".ss-actions", { y: 16, opacity: 0, duration: 0.4 }, "-=0.2");
    },
    { scope: pageRef },
  );

  return (
    <div className="ss" ref={pageRef}>
      <div className="ss-hero">
        <div className="ss-burst">
          {dots.map((d, i) => (
            <span
              className="ss-dot"
              key={i}
              style={{
                top: d.top,
                left: d.left,
                width: d.size,
                height: d.size,
                background: d.color,
              }}
            />
          ))}

          <div className="ss-circle">
            <span className="ss-check">
              <CheckIcon size={44} strokeWidth={3.2} />
            </span>
          </div>
        </div>

        <h1 className="ss-title">Transaction Successful</h1>
        <p className="ss-sub">Your money has been sent</p>
      </div>

      <div className="ss-card">
        <div className="ss-row">
          <div className="ss-row-label">To</div>
          <div className="ss-row-split">
            <strong>{name}</strong>
            <strong className="ss-amount">
              ₦
              {Number(amount).toLocaleString("en-NG", {
                minimumFractionDigits: 2,
              })}
            </strong>
          </div>
        </div>

        <div className="ss-row">
          <div className="ss-row-label">Reference ID</div>
          <div className="ss-row-value">{reference}</div>
        </div>

        <div className="ss-row">
          <div className="ss-row-label">Date &amp; Time</div>
          <div className="ss-row-value">{formatDate(date)}</div>
        </div>
      </div>

      <div className="ss-actions">
        <button className="ss-btn ss-btn-outline">View Receipt</button>
        <button className="ss-btn ss-btn-dark" onClick={() => navigate("/app")}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default SendSuccess;
