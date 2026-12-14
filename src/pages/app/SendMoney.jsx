import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeftIcon,
  SearchIcon,
  BankIcon,
  UserIcon,
  PhoneIcon,
  QrIcon,
} from "../../components/AppIcons";
import godwin from "../../assets/godwin.jpg";
import "../../styles/send-money.css";

const recent = [
  { name: "Godwin Ade", accountNumber: "0123456789", img: godwin },
  { name: "Tolu Daniel", accountNumber: "0234567891", color: "#f1e3c6" },
  { name: "Jennifer A.", accountNumber: "0345678912", color: "#e6dccf" },
  { name: "Mide O.", accountNumber: "0456789123", color: "#d9d9d6" },
];

const transferOptions = [
  { label: "Bank Transfer", icon: BankIcon, to: "/app/send/transfer" },
  { label: "ETHLY User", icon: UserIcon, to: "/app/send/transfer" },
  { label: "Phone Number", icon: PhoneIcon },
  { label: "QR Code", icon: QrIcon },
];

function SendMoney() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const filtered = recent.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase()),
  );

  function sendTo(contact) {
    navigate("/app/send/transfer", {
      state: {
        recipient: {
          name: contact.name,
          accountNumber: contact.accountNumber,
        },
      },
    });
  }

  return (
    <div className="send">
      <header className="send-header">
        <button
          className="send-back"
          onClick={() => navigate("/app")}
          aria-label="Back"
        >
          <ChevronLeftIcon size={22} />
        </button>
        <h1>Send Money</h1>
        <span />
      </header>

      <div className="send-search">
        <SearchIcon size={18} />
        <input
          type="text"
          placeholder="Search recipient"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <h2 className="send-label">Recent</h2>

      <div className="send-recent">
        {filtered.map((r) => (
          <button
            className="send-contact"
            key={r.name}
            onClick={() => sendTo(r)}
          >
            {r.img ? (
              <img src={r.img} alt="" className="send-avatar" />
            ) : (
              <span className="send-avatar" style={{ background: r.color }}>
                {r.name.charAt(0)}
              </span>
            )}
            <span className="send-contact-name">{r.name}</span>
          </button>
        ))}

        {filtered.length === 0 && (
          <p className="send-empty">No recipients found.</p>
        )}
      </div>

      <hr className="send-divider" />

      <h2 className="send-label">Transfer to</h2>

      <div className="send-options">
        {transferOptions.map(({ label, icon: Icon, to }) => (
          <button
            className="send-option"
            key={label}
            onClick={() => to && navigate(to)}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default SendMoney;
