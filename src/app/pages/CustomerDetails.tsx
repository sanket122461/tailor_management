import { Link, useParams } from "react-router";
import { ArrowLeft, Phone, Mail, MapPin, Edit, Ruler, ShoppingBag } from "lucide-react";

export function CustomerDetails() {
  const { id } = useParams();

  const customer = {
    id: id || "CUST-001",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    email: "rajesh.kumar@email.com",
    address: "123 MG Road, Mumbai, Maharashtra - 400001",
    joinDate: "2025-01-15",
    totalOrders: 12,
    totalSpent: "₹85,000",
  };

  const orderHistory = [
    { id: "ORD-1234", item: "Wedding Sherwani", date: "2026-04-02", amount: "₹15,000", status: "In Progress" },
    { id: "ORD-1189", item: "Kurta Pajama", date: "2026-03-15", amount: "₹5,500", status: "Delivered" },
    { id: "ORD-1156", item: "Business Suit", date: "2026-02-28", amount: "₹12,000", status: "Delivered" },
    { id: "ORD-1098", item: "Blazer", date: "2026-01-20", amount: "₹8,500", status: "Delivered" },
  ];

  const measurements = {
    lastUpdated: "2026-03-15",
    chest: "40",
    waist: "34",
    shoulder: "17",
    sleeveLength: "24",
    shirtLength: "30",
    neck: "15.5",
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/customers" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Customers
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{customer.name}</h1>
            <p className="text-gray-600 mt-1">{customer.id}</p>
          </div>
          <Link
            to={`/measurements/${customer.id}`}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            <Ruler className="w-5 h-5" />
            Update Measurements
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Info */}
        <div className="lg:col-span-1 space-y-6">
          {/* Contact Card */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-indigo-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium text-gray-900">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-indigo-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{customer.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-indigo-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="font-medium text-gray-900">{customer.address}</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 flex items-center justify-center gap-2 border-2 border-indigo-600 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-50 transition">
              <Edit className="w-4 h-4" />
              Edit Details
            </button>
          </div>

          {/* Stats Card */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Statistics</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Customer Since</p>
                <p className="text-lg font-bold text-gray-900">{customer.joinDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Orders</p>
                <p className="text-lg font-bold text-gray-900">{customer.totalOrders}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Spent</p>
                <p className="text-lg font-bold text-green-600">{customer.totalSpent}</p>
              </div>
            </div>
          </div>

          {/* Measurements Card */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Measurements</h2>
              <span className="text-xs text-gray-500">Updated: {measurements.lastUpdated}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Chest</p>
                <p className="font-bold text-gray-900">{measurements.chest}"</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Waist</p>
                <p className="font-bold text-gray-900">{measurements.waist}"</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Shoulder</p>
                <p className="font-bold text-gray-900">{measurements.shoulder}"</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Sleeve</p>
                <p className="font-bold text-gray-900">{measurements.sleeveLength}"</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Length</p>
                <p className="font-bold text-gray-900">{measurements.shirtLength}"</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Neck</p>
                <p className="font-bold text-gray-900">{measurements.neck}"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Order History</h2>
                <Link
                  to="/orders/new"
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition text-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  New Order
                </Link>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {orderHistory.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-indigo-300 hover:shadow-md transition"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Link
                          to={`/orders/${order.id}`}
                          className="font-bold text-indigo-600 hover:text-indigo-800"
                        >
                          {order.id}
                        </Link>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === "Delivered"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-900 font-medium">{order.item}</p>
                      <p className="text-sm text-gray-500 mt-1">{order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900">{order.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
