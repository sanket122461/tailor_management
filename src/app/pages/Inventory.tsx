import { useState } from "react";
import { Search, Plus, AlertTriangle, Package } from "lucide-react";

const inventoryData = [
  {
    id: "FAB-001",
    name: "Premium Silk Brocade",
    category: "Silk",
    color: "Gold",
    quantity: 25,
    unit: "meters",
    minStock: 10,
    pricePerUnit: 450,
    supplier: "Silk House Mumbai",
    lastRestocked: "2026-03-28",
  },
  {
    id: "FAB-002",
    name: "Cotton Poplin",
    category: "Cotton",
    color: "White",
    quantity: 150,
    unit: "meters",
    minStock: 50,
    pricePerUnit: 120,
    supplier: "Cotton Mills Ltd",
    lastRestocked: "2026-04-01",
  },
  {
    id: "FAB-003",
    name: "Wool Suiting",
    category: "Wool",
    color: "Navy Blue",
    quantity: 8,
    unit: "meters",
    minStock: 15,
    pricePerUnit: 800,
    supplier: "Wool Traders",
    lastRestocked: "2026-03-15",
  },
  {
    id: "FAB-004",
    name: "Linen Blend",
    category: "Linen",
    color: "Beige",
    quantity: 40,
    unit: "meters",
    minStock: 20,
    pricePerUnit: 350,
    supplier: "Linen Co.",
    lastRestocked: "2026-03-30",
  },
  {
    id: "FAB-005",
    name: "Velvet Fabric",
    category: "Velvet",
    color: "Maroon",
    quantity: 5,
    unit: "meters",
    minStock: 10,
    pricePerUnit: 600,
    supplier: "Premium Textiles",
    lastRestocked: "2026-03-20",
  },
  {
    id: "FAB-006",
    name: "Georgette",
    category: "Synthetic",
    color: "Pink",
    quantity: 60,
    unit: "meters",
    minStock: 30,
    pricePerUnit: 200,
    supplier: "Fabric World",
    lastRestocked: "2026-04-02",
  },
];

export function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredInventory = inventoryData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.color.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = inventoryData.filter((item) => item.quantity < item.minStock);
  const totalValue = inventoryData.reduce(
    (sum, item) => sum + item.quantity * item.pricePerUnit,
    0
  );

  const categories = ["All", ...Array.from(new Set(inventoryData.map((item) => item.category)))];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600 mt-1">Track and manage fabric stock</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
          <Plus className="w-5 h-5" />
          Add Fabric
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600">Total Items</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{inventoryData.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-red-100 p-2 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600">Low Stock</h3>
          </div>
          <p className="text-3xl font-bold text-red-600">{lowStockItems.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-green-100 p-2 rounded-lg">
              <Package className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600">Total Value</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">₹{totalValue.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600">Categories</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600">{categories.length - 1}</p>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-red-900 mb-1">Low Stock Alert!</h3>
              <p className="text-sm text-red-800">
                {lowStockItems.length} item(s) are running low on stock. Please restock soon:{" "}
                <span className="font-semibold">
                  {lowStockItems.map((item) => item.name).join(", ")}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, ID, or color..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                  categoryFilter === category
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInventory.map((item) => {
          const isLowStock = item.quantity < item.minStock;
          const stockPercentage = (item.quantity / item.minStock) * 100;

          return (
            <div
              key={item.id}
              className={`bg-white rounded-xl shadow-sm p-6 border transition hover:shadow-lg ${
                isLowStock ? "border-red-300" : "border-gray-100"
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.id}</p>
                </div>
                {isLowStock && (
                  <div className="bg-red-100 p-2 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Category</span>
                  <span className="font-semibold text-gray-900">{item.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Color</span>
                  <span className="font-semibold text-gray-900">{item.color}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Price/Unit</span>
                  <span className="font-semibold text-gray-900">₹{item.pricePerUnit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Supplier</span>
                  <span className="font-semibold text-gray-900 text-sm truncate">
                    {item.supplier}
                  </span>
                </div>
              </div>

              {/* Stock Level */}
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Stock Level</span>
                  <span
                    className={`font-bold ${isLowStock ? "text-red-600" : "text-green-600"}`}
                  >
                    {item.quantity} {item.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      isLowStock ? "bg-red-500" : "bg-green-500"
                    }`}
                    style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Min stock: {item.minStock} {item.unit}</p>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500">Last restocked: {item.lastRestocked}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition text-sm">
                  Update Stock
                </button>
                <button className="flex-1 border-2 border-indigo-600 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-50 transition text-sm">
                  Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredInventory.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No inventory items found matching your search.</p>
        </div>
      )}
    </div>
  );
}
