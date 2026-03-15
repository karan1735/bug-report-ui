import { Card } from "../components/Card";
import { StatusBadge } from "../components/StatusBadge";
import { PriorityBadge } from "../components/PriorityBadge";
import { Bug, AlertCircle, Clock, CheckCircle2 } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const summaryStats = [
  {
    title: "Total Bugs",
    value: "127",
    icon: Bug,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    title: "Open Bugs",
    value: "34",
    icon: AlertCircle,
    color: "text-red-600",
    bgColor: "bg-red-100",
  },
  {
    title: "In Progress",
    value: "48",
    icon: Clock,
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  {
    title: "Resolved Bugs",
    value: "45",
    icon: CheckCircle2,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
];

const recentBugs = [
  {
    id: "BUG-1240",
    title: "Search functionality slow",
    priority: "Medium" as const,
    status: "Open" as const,
    assignedDeveloper: "Mike Johnson",
    createdDate: "2026-03-15",
  },
  {
    id: "BUG-1239",
    title: "Profile image upload fails",
    priority: "High" as const,
    status: "In Progress" as const,
    assignedDeveloper: "Sarah Smith",
    createdDate: "2026-03-14",
  },
  {
    id: "BUG-1238",
    title: "API endpoint returning 500 error",
    priority: "Critical" as const,
    status: "Open" as const,
    assignedDeveloper: "John Doe",
    createdDate: "2026-03-13",
  },
  {
    id: "BUG-1236",
    title: "Email notifications delayed",
    priority: "Medium" as const,
    status: "In Progress" as const,
    assignedDeveloper: "Mike Johnson",
    createdDate: "2026-03-12",
  },
  {
    id: "BUG-1235",
    title: "Dashboard charts not loading",
    priority: "Critical" as const,
    status: "In Progress" as const,
    assignedDeveloper: "Sarah Smith",
    createdDate: "2026-03-11",
  },
];

const priorityData = [
  { name: "Low", value: 15, color: "#9CA3AF" },
  { name: "Medium", value: 45, color: "#3B82F6" },
  { name: "High", value: 38, color: "#F97316" },
  { name: "Critical", value: 29, color: "#EF4444" },
];

export function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1">
          Overview of your bug tracking system
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {summaryStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-semibold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Recent Bugs Table */}
        <div className="col-span-2">
          <Card>
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">Recent Bugs</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bug ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentBugs.map((bug) => (
                    <tr key={bug.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">{bug.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-900">{bug.title}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <PriorityBadge priority={bug.priority} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={bug.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Bug Priority Distribution Chart */}
        <div className="col-span-1">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Bug Priority Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {priorityData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <span className="font-medium text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
