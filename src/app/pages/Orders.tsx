import { useState } from "react";
import { Link } from "react-router";
import { Search, Plus, Filter, Calendar } from "lucide-react";

const ordersData = [
  {
    id: "ORD-1234",
    customer: "Rajesh Kumar",
    item: "Wedding Sherwani",
    fabric: "Silk Brocade",
    amount: "₹15,000",
    status: "In Progress",
    deliveryDate: "2026-04-15",
    orderDate: "2026-04-02",
    priority: "High",
  },
  {
    id: "ORD-1235",
    customer: "Priya Sharma",
    item: "Salwar Suit",
    fabric: "Cotton",
    amount: "₹4,500",
    status: "Measurement",
    deliveryDate: "2026-04-10",
    orderDate: "2026-04-03",
    priority: "Normal",
  },
  {
    id: "ORD-1236",
    customer: "Amit Patel",
    item: "Business Suit",
    fabric: "Wool",
    amount: "₹12,000",
    status: "Ready",
    deliveryDate: "2026-04-05",
    orderDate: "2026-04-01",
    priority: "Normal",
  },
  {
    id: "ORD-1237",
    customer: "Sneha Reddy",
    item: "Lehenga",
    fabric: "Silk",
    amount: "₹25,000",
    status: "In Progress",
    deliveryDate: "2026-04-20",
    orderDate: "2026-04-04",
    priority: "High",
  },
  {
    id: "ORD-1238",
    customer: "Vikram Singh",
    item: "Blazer",
    fabric: "Linen",
    amount: "₹8,500",
    status: "Delivered",
    deliveryDate: "2026-03-30",
    orderDate: "2026-03-20",
    priority: "Normal",
  },
];

const statusColors = {
  "Measurement": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "In Progress": "bg-blue-100 text-blue-700 border-blue-200",
  "Ready": "bg-green-100 text-green-700 border-green-200",
  "Delivered": "bg-gray-100 text-gray-700 border-gray-200",
};

export function Orders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredOrders = ordersData.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.item.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statuses = ["All", "Measurement", "In Progress", "Ready", "Delivered"];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-600 mt-1">Track and manage all customer orders</p>
        </div>
        <Link
          to="/orders/new"
          className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition shadow-lg shadow-green-200"
        >
          <Plus className="w-5 h-5" />
          New Order
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Orders</h3>
          <p className="text-3xl font-bold text-gray-900">{ordersData.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">In Progress</h3>
          <p className="text-3xl font-bold text-blue-600">
            {ordersData.filter((o) => o.status === "In Progress").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Ready</h3>
          <p className="text-3xl font-bold text-green-600">
            {ordersData.filter((o) => o.status === "Ready").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">This Month</h3>
          <p className="text-3xl font-bold text-purple-600">5</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by order ID, customer, or item..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <div className="flex gap-2 overflow-x-auto">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                    statusFilter === status
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Item
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Fabric
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Delivery
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Priority
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link
                      to={`/orders/${order.id}`}
                      className="text-indigo-600 hover:text-indigo-800 font-bold"
                    >
                      {order.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{order.customer}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{order.item}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{order.fabric}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-bold text-gray-900">{order.amount}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        statusColors[order.status as keyof typeof statusColors]
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{order.deliveryDate}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.priority === "High"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {order.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No orders found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
