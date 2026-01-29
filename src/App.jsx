import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  useLocation,
} from "react-router";
import {
  FiGrid,
  FiPhone,
  FiCalendar,
  FiSettings,
  FiLogOut,
  FiBell,
} from "react-icons/fi";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";

/* -------------------- LAYOUT -------------------- */

function Layout() {
  return (
    <div className="flex h-screen bg-base-100 text-white">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="w-64 bg-base-200 flex flex-col justify-between">
      <div>
        <div className="px-6 py-5 text-xl font-bold text-primary">
          Ubreakfix AI
        </div>

        <nav className="menu px-4 gap-1">
          <NavLink to="/" end className="menu-item">
            <FiGrid /> Dashboard
          </NavLink>
          <NavLink to="/calls" className="menu-item">
            <FiPhone /> Call Logs
          </NavLink>
          <NavLink to="/appointments" className="menu-item">
            <FiCalendar /> Appointments
          </NavLink>
          <NavLink to="/settings" className="menu-item">
            <FiSettings /> Settings
          </NavLink>
        </nav>
      </div>

      <button className="btn btn-error btn-outline m-4">
        <FiLogOut /> Log Out
      </button>
    </aside>
  );
}

function Topbar() {
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard Overview";
      case "/settings":
        return "Settings";
      case "/appointments":
        return "Appointments";
      case "/calls":
        return "Call Logs & History";
      default:
        return "";
    }
  };

  return (
    <header
      className="flex items-center justify-between px-6 bg-base-200"
      style={{ height: 96, maxWidth: 1199 }}
    >
      <h1 className="text-xl font-semibold">{getTitle()}</h1>

      <div className="flex items-center gap-4">
        <button className="btn btn-ghost btn-circle">
          <FiBell size={20} />
        </button>

        <div className="avatar">
          <div className="w-10 rounded-full">
            <img src="https://i.pravatar.cc/40" />
          </div>
        </div>
      </div>
    </header>
  );
}

/* -------------------- DASHBOARD -------------------- */

function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        <StatCard title="Total Calls" value="472" trend="+12%" />
        <StatCard title="AI Handled Calls" value="312" trend="+8%" />
        <StatCard title="Warm Transfers" value="41" trend="+3%" />
        <StatCard title="Appointments Booked" value="86" trend="+14%" />
        <StatCard title="Missed Calls" value="23" trend="-5%" />
        <StatCard title="Avg Call Duration" value="4m 32s" trend="-2%" />
      </div>

      <CallTrendsChart />
    </div>
  );
}

function StatCard({ title, value, trend }) {
  const positive = trend.includes("+");

  return (
    <div className="bg-base-200 rounded-xl p-5">
      <p className="text-sm text-gray-400">{title}</p>
      <div className="flex items-end justify-between mt-2">
        <h2 className="text-2xl font-bold">{value}</h2>
        <span
          className={`text-sm font-semibold ${
            positive ? "text-success" : "text-error"
          }`}
        >
          {trend}
        </span>
      </div>
    </div>
  );
}

const chartData = [
  { day: "Mon", calls: 52 },
  { day: "Tue", calls: 68 },
  { day: "Wed", calls: 61 },
  { day: "Thu", calls: 74 },
  { day: "Fri", calls: 89 },
  { day: "Sat", calls: 65 },
  { day: "Sun", calls: 63 },
];

function CallTrendsChart() {
  return (
    <div className="bg-base-200 rounded-xl p-6 h-80">
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="font-semibold">Call Trends</h3>
          <p className="text-sm text-gray-400">This week • Total 472 calls</p>
        </div>
        <button className="btn btn-sm btn-outline">This Week</button>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <XAxis dataKey="day" stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="calls"
            stroke="#3B82F6"
            fill="url(#colorCalls)"
            strokeWidth={2}
          />
          <defs>
            <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/* -------------------- Call Logs -------------------- */

function CallLogs() {
  const calls = [
    {
      id: 1,
      phone: "+1 202-555-0142",
      duration: "4m 12s",
      status: "AI Resolved",
      issue: "Screen Replacement",
      transcript: [
        { from: "AI", text: "Thanks for calling Ubreakfix. How can I help?" },
        { from: "User", text: "My phone screen is cracked." },
        { from: "AI", text: "I can book a screen repair for you today." },
      ],
    },
    {
      id: 2,
      phone: "+1 202-555-0199",
      duration: "6m 03s",
      status: "Warm Transfer",
      issue: "Battery Issue",
      transcript: [
        { from: "AI", text: "What issue are you facing?" },
        { from: "User", text: "Battery drains fast." },
        {
          from: "AI",
          text: "Let me connect you with a technician.",
        },
      ],
    },
  ];

  const [selected, setSelected] = useState(calls[0]);
  const [search, setSearch] = useState("");

  const filteredCalls = calls.filter((c) =>
    c.phone.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      {/* LEFT: CALL LIST */}
      <div className="col-span-5 bg-base-200 rounded-xl p-4 flex flex-col">
        <input
          type="text"
          placeholder="Search phone number..."
          className="input input-bordered mb-4 bg-base-100"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="space-y-2 overflow-y-auto">
          {filteredCalls.map((call) => (
            <div
              key={call.id}
              onClick={() => setSelected(call)}
              className={`p-4 rounded-lg cursor-pointer border transition ${
                selected.id === call.id
                  ? "border-primary bg-base-300"
                  : "border-base-300 hover:bg-base-300"
              }`}
            >
              <div className="flex justify-between">
                <p className="font-semibold">{call.phone}</p>
                <span
                  className={`badge ${
                    call.status === "AI Resolved"
                      ? "badge-success"
                      : "badge-warning"
                  }`}
                >
                  {call.status}
                </span>
              </div>
              <p className="text-sm text-gray-400">
                {call.issue} • {call.duration}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: CALL DETAILS */}
      <div className="col-span-7 bg-base-200 rounded-xl p-6 flex flex-col">
        <div className="border-b border-base-300 pb-4 mb-4">
          <h2 className="text-lg font-semibold">{selected.phone}</h2>
          <p className="text-sm text-gray-400">
            {selected.issue} • {selected.duration}
          </p>

          <button className="btn btn-sm btn-primary mt-3">
            ▶ Play Audio Recording
          </button>
        </div>

        {/* TRANSCRIPT */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {selected.transcript.map((msg, index) => (
            <div
              key={index}
              className={`max-w-[80%] p-3 rounded-lg text-sm ${
                msg.from === "AI"
                  ? "bg-primary text-white self-start"
                  : "bg-base-300 self-end ml-auto"
              }`}
            >
              <p className="opacity-70 text-xs mb-1">{msg.from}</p>
              {msg.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
/* -------------------- Appointments -------------------- */

function Appointments() {
  const appointments = [
    {
      id: 1,
      name: "John Doe",
      phone: "+1 202-555-0123",
      email: "john@email.com",
      device: "iPhone 13",
      repair: "Screen Replacement",
      date: "2026-02-02",
      slot: "Morning",
      time: "10:30 AM",
      status: "AI Booked",
    },
    {
      id: 2,
      name: "Sarah Lee",
      phone: "+1 202-555-0189",
      email: "sarah@email.com",
      device: "Samsung S22",
      repair: "Battery Issue",
      date: "2026-02-02",
      slot: "Afternoon",
      time: "2:00 PM",
      status: "Pending",
    },
  ];

  return (
    <div className="space-y-6">
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-3 gap-6">
        <SummaryCard title="Total Booked" value="86" />
        <SummaryCard title="AI Booked" value="63" color="success" />
        <SummaryCard title="Pending" value="23" color="warning" />
      </div>

      {/* BOOKING LINK */}
      <div className="bg-base-200 rounded-xl p-6 flex items-center gap-4">
        <input
          type="text"
          readOnly
          value="https://ubreakfix.ai/book-appointment"
          className="input input-bordered flex-1 bg-base-100"
        />
        <button
          className="btn btn-primary"
          onClick={() =>
            navigator.clipboard.writeText(
              "https://ubreakfix.ai/book-appointment",
            )
          }
        >
          Copy Link
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-base-200 rounded-xl p-6">
        <h2 className="font-semibold mb-4">Appointments</h2>

        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Client</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Device</th>
                <th>Repair</th>
                <th>Date</th>
                <th>Slot</th>
                <th>Start</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td className="font-medium">{a.name}</td>
                  <td>{a.phone}</td>
                  <td>{a.email}</td>
                  <td>{a.device}</td>
                  <td>{a.repair}</td>
                  <td>{a.date}</td>
                  <td>{a.slot}</td>
                  <td>{a.time}</td>
                  <td>
                    <span
                      className={`badge ${
                        a.status === "AI Booked"
                          ? "badge-success"
                          : "badge-warning"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-end mt-4 gap-2">
          <button className="btn btn-sm btn-outline">Prev</button>
          <button className="btn btn-sm btn-primary">1</button>
          <button className="btn btn-sm btn-outline">2</button>
          <button className="btn btn-sm btn-outline">Next</button>
        </div>
      </div>
    </div>
  );
}

/* -------------------- SMALL COMPONENT -------------------- */

function SummaryCard({ title, value, color }) {
  return (
    <div className="bg-base-200 rounded-xl p-5">
      <p className="text-sm text-gray-400">{title}</p>
      <h2
        className={`text-2xl font-bold mt-2 ${
          color === "success"
            ? "text-success"
            : color === "warning"
              ? "text-warning"
              : ""
        }`}
      >
        {value}
      </h2>
    </div>
  );
}
// end appointment
function Settings() {
  const [tab, setTab] = useState("profile");
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Alex Morgan",
    email: "alex@ubreakfix.com",
    store: "Ubreakfix Downtown",
    address: "123 Main Street, NY",
  });

  return (
    <div className="space-y-6 max-w-4xl">
      {/* TABS */}
      <div className="tabs tabs-boxed bg-base-200 w-fit">
        <button
          className={`tab ${tab === "profile" ? "tab-active" : ""}`}
          onClick={() => setTab("profile")}
        >
          Profile
        </button>
        <button
          className={`tab ${tab === "password" ? "tab-active" : ""}`}
          onClick={() => setTab("password")}
        >
          Password
        </button>
      </div>

      {/* PROFILE TAB */}
      {tab === "profile" && (
        <div className="bg-base-200 rounded-xl p-6 space-y-6">
          {/* HEADER */}
          <div className="flex items-center gap-4">
            <div className="avatar">
              <div className="w-16 rounded-full">
                <img src="https://i.pravatar.cc/100" />
              </div>
            </div>

            <div className="flex-1">
              <h2 className="font-semibold text-lg">Profile Information</h2>
              <p className="text-sm text-gray-400">
                Manage your store and account details
              </p>
            </div>

            <button
              className="btn btn-sm btn-outline"
              onClick={() => setEditing(!editing)}
            >
              {editing ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="table">
              <tbody>
                <ProfileRow
                  label="Full Name"
                  value={profile.name}
                  editing={editing}
                  onChange={(v) =>
                    setProfile({ ...profile, name: v })
                  }
                />
                <ProfileRow
                  label="Email"
                  value={profile.email}
                  editing={editing}
                  onChange={(v) =>
                    setProfile({ ...profile, email: v })
                  }
                />
                <ProfileRow
                  label="Store Name"
                  value={profile.store}
                  editing={editing}
                  onChange={(v) =>
                    setProfile({ ...profile, store: v })
                  }
                />
                <ProfileRow
                  label="Store Address"
                  value={profile.address}
                  editing={editing}
                  onChange={(v) =>
                    setProfile({ ...profile, address: v })
                  }
                />
              </tbody>
            </table>
          </div>

          {editing && (
            <div className="flex justify-end gap-2">
              <button
                className="btn btn-primary"
                onClick={() => setEditing(false)}
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      )}

      {/* PASSWORD TAB */}
      {tab === "password" && (
        <div className="bg-base-200 rounded-xl p-6 max-w-lg space-y-4">
          <h2 className="font-semibold text-lg">Change Password</h2>

          <input
            type="password"
            placeholder="Current Password"
            className="input input-bordered w-full bg-base-100"
          />
          <input
            type="password"
            placeholder="New Password"
            className="input input-bordered w-full bg-base-100"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            className="input input-bordered w-full bg-base-100"
          />

          <div className="flex justify-end">
            <button className="btn btn-primary">
              Update Password
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------- HELPER ROW -------------------- */

function ProfileRow({ label, value, editing, onChange }) {
  return (
    <tr>
      <th className="w-48 text-gray-400">{label}</th>
      <td>
        {editing ? (
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="input input-sm input-bordered bg-base-100 w-full"
          />
        ) : (
          <span>{value}</span>
        )}
      </td>
    </tr>
  );
}

/* -------------------- APP ROOT -------------------- */

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/calls" element={<CallLogs />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
