import { useState } from "react";
import { Link } from "react-router";
import { Search, Plus, Phone, Mail, MapPin, Eye, Ruler } from "lucide-react";

const customersData = [
  {
    id: "CUST-001",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    email: "rajesh.kumar@email.com",
    address: "Mumbai, Maharashtra",
    totalOrders: 12,
    lastVisit: "2026-04-01",
  },
  {
    id: "CUST-002",
    name: "Priya Sharma",
    phone: "+91 98765 43211",
    email: "priya.sharma@email.com",
    address: "Delhi, India",
    totalOrders: 8,
    lastVisit: "2026-04-03",
  },
  {
    id: "CUST-003",
    name: "Amit Patel",
    phone: "+91 98765 43212",
    email: "amit.patel@email.com",
    address: "Ahmedabad, Gujarat",
    totalOrders: 15,
    lastVisit: "2026-03-28",
  },
  {
    id: "CUST-004",
    name: "Sneha Reddy",
    phone: "+91 98765 43213",
    email: "sneha.reddy@email.com",
    address: "Hyderabad, Telangana",
    totalOrders: 6,
    lastVisit: "2026-04-04",
  },
  {
    id: "CUST-005",
    name: "Vikram Singh",
    phone: "+91 98765 43214",
    email: "vikram.singh@email.com",
    address: "Jaipur, Rajasthan",
    totalOrders: 20,
    lastVisit: "2026-03-30",
  },
  {
    id: "CUST-006",
    name: "Ananya Iyer",
    phone: "+91 98765 43215",
    email: "ananya.iyer@email.com",
    address: "Bangalore, Karnataka",
    totalOrders: 10,
    lastVisit: "2026-04-02",
  },
];

export function Customers() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = customersData.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
          <p className="text-gray-600 mt-1">Manage your customer database</p>
        </div>
        <Link
          to="/customers/add"
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
        >
          <Plus className="w-5 h-5" />
          Add Customer
        </Link>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, phone, or customer ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Customers</h3>
          <p className="text-3xl font-bold text-gray-900">{customersData.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Active This Month</h3>
          <p className="text-3xl font-bold text-green-600">4</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">New This Week</h3>
          <p className="text-3xl font-bold text-blue-600">2</p>
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => (
          <div
            key={customer.id}
            className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-lg transition"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{customer.name}</h3>
                  <p className="text-xs text-gray-500">{customer.id}</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="truncate">{customer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>{customer.address}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-xs text-gray-600">Total Orders</p>
                <p className="text-lg font-bold text-gray-900">{customer.totalOrders}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600">Last Visit</p>
                <p className="text-sm font-semibold text-gray-900">{customer.lastVisit}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Link
                to={`/customers/${customer.id}`}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition text-sm"
              >
                <Eye className="w-4 h-4" />
                View
              </Link>
              <Link
                to={`/measurements/${customer.id}`}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-indigo-600 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-50 transition text-sm"
              >
                <Ruler className="w-4 h-4" />
                Measure
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No customers found matching your search.</p>
        </div>
      )}
    </div>
  );
}
