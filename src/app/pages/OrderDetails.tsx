import { Link, useParams } from "react-router";
import { ArrowLeft, User, Calendar, Package, IndianRupee, CheckCircle, Clock } from "lucide-react";

export function OrderDetails() {
  const { id } = useParams();

  const order = {
    id: id || "ORD-1234",
    customer: {
      id: "CUST-001",
      name: "Rajesh Kumar",
      phone: "+91 98765 43210",
    },
    item: "Wedding Sherwani",
    fabric: "Silk Brocade - Gold",
    quantity: 1,
    orderDate: "2026-04-02",
    deliveryDate: "2026-04-15",
    status: "In Progress",
    priority: "High",
    totalAmount: 15000,
    advancePayment: 7500,
    balanceAmount: 7500,
    measurements: {
      chest: "40",
      waist: "34",
      shoulder: "17",
      sleeveLength: "24",
      shirtLength: "30",
      neck: "15.5",
    },
    timeline: [
      { date: "2026-04-02", status: "Order Placed", completed: true },
      { date: "2026-04-03", status: "Measurement Taken", completed: true },
      { date: "2026-04-05", status: "Fabric Selected", completed: true },
      { date: "2026-04-08", status: "Stitching Started", completed: true },
      { date: "2026-04-12", status: "First Fitting", completed: false },
      { date: "2026-04-15", status: "Ready for Delivery", completed: false },
    ],
    notes: "Customer requested gold embroidery on collar and cuffs. Premium buttons to be used.",
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/orders" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Orders
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{order.id}</h1>
            <p className="text-gray-600 mt-1">Order placed on {order.orderDate}</p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`px-4 py-2 rounded-lg font-semibold ${
                order.status === "In Progress"
                  ? "bg-blue-100 text-blue-700"
                  : order.status === "Ready"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {order.status}
            </span>
            <span
              className={`px-4 py-2 rounded-lg font-semibold ${
                order.priority === "High"
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {order.priority} Priority
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Item Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Item Details
            </h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Item Type</p>
                <p className="font-bold text-gray-900 text-lg">{order.item}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Fabric</p>
                <p className="font-bold text-gray-900 text-lg">{order.fabric}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Quantity</p>
                <p className="font-bold text-gray-900 text-lg">{order.quantity}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Delivery Date</p>
                <p className="font-bold text-indigo-600 text-lg">{order.deliveryDate}</p>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Customer Information
            </h2>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <Link
                  to={`/customers/${order.customer.id}`}
                  className="font-bold text-lg text-indigo-600 hover:text-indigo-800"
                >
                  {order.customer.name}
                </Link>
                <p className="text-gray-600 text-sm mt-1">{order.customer.id}</p>
                <p className="text-gray-600 text-sm mt-1">{order.customer.phone}</p>
              </div>
            </div>
          </div>

          {/* Measurements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Measurements
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(order.measurements).map(([key, value]) => (
                <div key={key} className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 capitalize mb-1">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </p>
                  <p className="text-xl font-bold text-gray-900">{value}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Order Timeline
            </h2>
            <div className="space-y-4">
              {order.timeline.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        item.completed
                          ? "bg-green-500"
                          : "bg-gray-300"
                      }`}
                    >
                      {item.completed ? (
                        <CheckCircle className="w-6 h-6 text-white" />
                      ) : (
                        <Clock className="w-6 h-6 text-white" />
                      )}
                    </div>
                    {index < order.timeline.length - 1 && (
                      <div
                        className={`w-0.5 h-12 ${
                          item.completed ? "bg-green-500" : "bg-gray-300"
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p
                      className={`font-semibold ${
                        item.completed ? "text-gray-900" : "text-gray-500"
                      }`}
                    >
                      {item.status}
                    </p>
                    <p className="text-sm text-gray-500">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <h3 className="font-bold text-amber-900 mb-2">Special Notes</h3>
              <p className="text-amber-800">{order.notes}</p>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Payment Summary */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl shadow-sm border border-indigo-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Amount</span>
                <span className="text-2xl font-bold text-gray-900">
                  ₹{order.totalAmount.toLocaleString()}
                </span>
              </div>
              <div className="h-px bg-indigo-200" />
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Advance Paid</span>
                <span className="text-lg font-semibold text-green-600">
                  ₹{order.advancePayment.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Balance Due</span>
                <span className="text-lg font-semibold text-red-600">
                  ₹{order.balanceAmount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition">
                Update Status
              </button>
              <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition">
                Print Invoice
              </button>
              <button className="w-full border-2 border-indigo-600 text-indigo-600 py-3 rounded-lg font-medium hover:bg-indigo-50 transition">
                Send Notification
              </button>
              <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition">
                Edit Order
              </button>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Delivery</h2>
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-sm text-gray-600">Expected Delivery</p>
                <p className="font-bold text-gray-900">{order.deliveryDate}</p>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                📅 {Math.ceil((new Date(order.deliveryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
