import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BellIcon,
  EyeIcon,
  EyeOffIcon,
  PlusIcon,
  SendIcon,
  BillIcon,
  MoreIcon,
  PhoneIcon,
  UserIcon,
} from "../../components/AppIcons";
import godwin from "../../assets/godwin.jpg";
import "../../styles/dashboard.css";

const user = { name: "Rehoboth" };
const balance = 245680.5;

const quickActions = [
  { label: "Add Money", icon: PlusIcon },
  { label: "Send Money", icon: SendIcon, to: "/app/send" },
  { label: "Pay Bills", icon: BillIcon },
  { label: "More", icon: MoreIcon },
];

const transactions = [
  {
    id: 1,
    name: "To Godwin Ade",
    sub: "Transfer",
    amount: -20000,
    date: "Today, 10:30 AM",
    avatar: { type: "image", src: godwin },
  },
  {
    id: 2,
    name: "Netflix Subscription",
    sub: "Entertainment",
    amount: -4500,
    date: "Yesterday",
    avatar: { type: "netflix" },
  },
  {
    id: 3,
    name: "Airtime Top-up",
    sub: "Airtime",
    amount: -1000,
    date: "Yesterday",
    avatar: { type: "phone" },
  },
  {
    id: 4,
    name: "Received from Tolu",
    sub: "Transfer",
    amount: 50000,
    date: "Jul 28, 2025",
    avatar: { type: "person" },
  },
];

function formatAmount(amount) {
  const value = Math.abs(amount).toLocaleString("en-NG", {
    minimumFractionDigits: 2,
  });
  return `${amount > 0 ? "+" : ""}₦${value}`;
}

function Avatar({ avatar }) {
  if (avatar.type === "image") {
    return <img src={avatar.src} alt="" className="tx-avatar tx-avatar-img" />;
  }
  if (avatar.type === "netflix") {
    return <div className="tx-avatar tx-avatar-netflix">N</div>;
  }
  if (avatar.type === "phone") {
    return (
      <div className="tx-avatar tx-avatar-phone">
        <PhoneIcon size={16} />
      </div>
    );
  }
  return (
    <div className="tx-avatar tx-avatar-person">
      <UserIcon size={16} />
    </div>
  );
}

function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="dash">
      {/* HEADER */}
      <header className="dash-header">
        <div>
          <h1>Hello, {user.name} 👋</h1>
          <p>Good to see you again</p>
        </div>

        <button className="dash-bell" aria-label="Notifications">
          <BellIcon size={22} />
          <span className="dash-bell-dot" />
        </button>
      </header>

      {/* BALANCE CARD */}
      <section className="dash-balance">
        <div className="dash-balance-top">
          <span>Total Balance</span>
          <button
            onClick={() => setShowBalance((v) => !v)}
            aria-label="Toggle balance"
          >
            {showBalance ? <EyeIcon size={18} /> : <EyeOffIcon size={18} />}
          </button>
        </div>

        <div className="dash-balance-amount">
          {showBalance
            ? `₦${balance.toLocaleString("en-NG", { minimumFractionDigits: 2 })}`
            : "₦ ••••••••"}
        </div>

        <svg
          className="dash-sparkline"
          viewBox="0 0 300 60"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b8901f" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#b8901f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 44 C 20 30, 35 52, 58 40 S 92 20, 114 34 S 150 54, 176 32 S 216 14, 242 24 S 282 8, 300 5 L300 60 L0 60 Z"
            fill="url(#sparkFill)"
          />
          <path
            d="M0 44 C 20 30, 35 52, 58 40 S 92 20, 114 34 S 150 54, 176 32 S 216 14, 242 24 S 282 8, 300 5"
            fill="none"
            stroke="#b8901f"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="dash-balance-change">
          <span className="dash-diamond">◆</span> +12.5% this month
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="dash-actions">
        {quickActions.map(({ label, icon: Icon, to }) => (
          <button
            className="dash-action"
            key={label}
            onClick={() => to && navigate(to)}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </section>

      {/* RECENT TRANSACTIONS */}
      <section className="dash-recent">
        <div className="dash-recent-head">
          <h2>Recent Transactions</h2>
          <button
            className="dash-see-all"
            onClick={() => navigate("/app/transactions")}
          >
            See all
          </button>
        </div>

        <div className="dash-tx-list">
          {transactions.map((tx) => (
            <div className="dash-tx" key={tx.id}>
              <Avatar avatar={tx.avatar} />

              <div className="dash-tx-info">
                <span className="dash-tx-name">{tx.name}</span>
                <span className="dash-tx-sub">{tx.sub}</span>
              </div>

              <div className="dash-tx-right">
                <span
                  className={`dash-tx-amount ${tx.amount > 0 ? "positive" : ""}`}
                >
                  {formatAmount(tx.amount)}
                </span>
                <span className="dash-tx-date">{tx.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
