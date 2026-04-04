import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Users, ShoppingBag, IndianRupee, Download } from "lucide-react";

const monthlyRevenue = [
  { month: "Oct", revenue: 125000, orders: 45 },
  { month: "Nov", revenue: 148000, orders: 52 },
  { month: "Dec", revenue: 175000, orders: 61 },
  { month: "Jan", revenue: 162000, orders: 58 },
  { month: "Feb", revenue: 192000, orders: 67 },
  { month: "Mar", revenue: 215000, orders: 74 },
];

const itemTypes = [
  { name: "Shirts", value: 35, color: "#6366f1" },
  { name: "Pants", value: 25, color: "#8b5cf6" },
  { name: "Suits", value: 20, color: "#ec4899" },
  { name: "Sherwanis", value: 12, color: "#f59e0b" },
  { name: "Others", value: 8, color: "#10b981" },
];

const topCustomers = [
  { name: "Rajesh Kumar", orders: 12, spent: 85000 },
  { name: "Vikram Singh", orders: 10, spent: 72000 },
  { name: "Amit Patel", orders: 8, spent: 64000 },
  { name: "Sneha Reddy", orders: 7, spent: 58000 },
  { name: "Priya Sharma", orders: 6, spent: 45000 },
];

const fabricUsage = [
  { fabric: "Cotton", usage: 450 },
  { fabric: "Silk", usage: 280 },
  { fabric: "Wool", usage: 320 },
  { fabric: "Linen", usage: 180 },
  { fabric: "Synthetic", usage: 150 },
];

export function Reports() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Business insights and performance metrics</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-semibold">Monthly Revenue</h3>
          </div>
          <p className="text-3xl font-bold">₹2.15L</p>
          <p className="text-sm text-blue-100 mt-2">+12% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-semibold">Total Orders</h3>
          </div>
          <p className="text-3xl font-bold">74</p>
          <p className="text-sm text-green-100 mt-2">+10% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-semibold">New Customers</h3>
          </div>
          <p className="text-3xl font-bold">18</p>
          <p className="text-sm text-purple-100 mt-2">+15% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <IndianRupee className="w-6 h-6" />
            </div>
            <h3 className="font-semibold">Avg Order Value</h3>
          </div>
          <p className="text-3xl font-bold">₹2,905</p>
          <p className="text-sm text-orange-100 mt-2">+5% from last month</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ fill: "#6366f1", r: 5 }}
                name="Revenue (₹)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Item Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Item Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={itemTypes}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {itemTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Customers */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Top Customers</h2>
          <div className="space-y-4">
            {topCustomers.map((customer, index) => (
              <div key={customer.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{customer.name}</p>
                    <p className="text-sm text-gray-500">{customer.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">₹{customer.spent.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">Total spent</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fabric Usage */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Fabric Usage (meters)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fabricUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="fabric" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="usage" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
