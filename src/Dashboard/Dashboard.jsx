import StatsCard from "../stats/StatsCard";
import Charts from "../charts/Charts";
import { FiUsers, FiPhone, FiClock } from "react-icons/fi";
// AI
export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard
          title="Total Calls"
          value="127"
          value2="+12%"
          icon={<FiPhone />}
        />
        <StatsCard
          title="Answered Calls"
          value="98"
          value2="+8%"
          icon={<FiUsers />}
        />
        <StatsCard
          title="Avg Call Duration"
          value="3:42"
          value2="-5%"
          icon={<FiClock />}
        />
      </div>

      {/* Chart */}
      <Charts />

      {/* Table + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card bg-base-300 p-4">
          <h3 className="font-semibold mb-3">Recent Calls</h3>
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>User</th>
                <th>Status</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Kamrul Hasan</td>
                <td className="text-success">Answered</td>
                <td>4:10</td>
              </tr>
              <tr>
                <td>Mohammad Riaz</td>
                <td className="text-error">Missed</td>
                <td>—</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card bg-base-300 p-4">
          <h3 className="font-semibold mb-3">Recent Activity</h3>
          <ul className="space-y-2 text-sm">
            <li>📞 New call from Kamrul Hasan</li>
            <li>✅ Appointment confirmed</li>
            <li>⚠️ Missed call from Riaz</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
