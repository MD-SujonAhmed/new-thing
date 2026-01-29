import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
// AI
const data = [
  { day: "Mon", calls: 40 },
  { day: "Tue", calls: 65 },
  { day: "Wed", calls: 55 },
  { day: "Thu", calls: 80 },
  { day: "Fri", calls: 60 },
  { day: "Sat", calls: 90 },
  { day: "Sun", calls: 70 },
];

export default function Charts() {
  return (
    <div className="card bg-base-300 p-5">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Call Trends – This Week</h2>
        <p className="text-sm opacity-70">Total: 472 calls</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="calls"
              stroke="#3B82F6"
              fill="url(#colorCalls)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
