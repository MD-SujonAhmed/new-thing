import { FiHome, FiPhone, FiCalendar, FiSettings } from "react-icons/fi";

const menu = [
  { label: "Dashboard", icon: <FiHome /> },
  { label: "Call Logs", icon: <FiPhone /> },
  { label: "Appointments", icon: <FiCalendar /> },
  { label: "Settings", icon: <FiSettings /> },
];
// AI
export default function Sidebar() {
  return (
    <aside className="w-64 bg-base-300 p-4 sticky top-0 h-screen hidden md:block">
      <h1 className="text-xl font-bold text-primary mb-6">Call Admin</h1>
      <ul className="space-y-2">
        {menu.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-base-200 cursor-pointer"
          >
            {item.icon}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
