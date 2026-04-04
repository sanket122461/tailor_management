# TailorPro Management System

A comprehensive web-based tailor management system built with React, TypeScript, Tailwind CSS, and React Router.

## 🎯 Overview

TailorPro is a complete solution for managing a tailoring business, including customer management, order tracking, measurements, billing, inventory management, and analytics.

## ✨ Features

### 1. **Dashboard**
- Real-time business statistics and KPIs
- Recent orders overview
- Order trend charts
- Quick action buttons
- Low stock alerts
- Monthly performance metrics

### 2. **Customer Management**
- Complete customer database
- Customer profiles with contact information
- Order history for each customer
- Advanced search and filtering
- Add/Edit customer details
- Customer statistics (total orders, last visit, etc.)

### 3. **Measurements System**
- Comprehensive body measurement forms
- Shirt measurements (Chest, Waist, Shoulder, Sleeve, Length, Neck)
- Pant measurements (Waist, Seat, Thigh, Inseam, Outseam, Knee, Bottom)
- Additional info (Height, Weight, Body Type)
- Measurement history tracking
- Special notes and preferences

### 4. **Order Management**
- Create new orders with detailed information
- Order tracking with status updates
- Priority levels (Normal, High, Urgent)
- Delivery date management
- Order timeline visualization
- Multiple status stages:
  - Measurement
  - In Progress
  - Ready
  - Delivered
- Order search and filtering
- Order details view with complete information

### 5. **Billing & Invoices**
- Invoice generation and management
- Payment tracking (Total, Advance, Balance)
- Payment status (Paid, Partial, Pending)
- Revenue analytics
- Invoice search and filtering
- Export invoices (PDF/Print)
- Payment summary dashboard

### 6. **Inventory Management**
- Fabric stock tracking
- Category-based organization
- Low stock alerts
- Stock level visualization
- Supplier information
- Price tracking
- Last restock date
- Total inventory value calculation
- Available categories:
  - Cotton
  - Silk
  - Wool
  - Linen
  - Velvet
  - Synthetic/Georgette

### 7. **Reports & Analytics**
- Monthly revenue trends
- Order analytics
- Item distribution charts
- Top customers ranking
- Fabric usage statistics
- Key performance indicators
- Export reports functionality

## 🚀 Technology Stack

- **Frontend Framework**: React 18+ with TypeScript
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Charts**: Recharts
- **Build Tool**: Vite

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── Layout.tsx              # Main layout with sidebar navigation
│   ├── pages/
│   │   ├── Dashboard.tsx           # Home dashboard
│   │   ├── Customers.tsx           # Customer list
│   │   ├── AddCustomer.tsx         # Add new customer form
│   │   ├── CustomerDetails.tsx     # Customer profile view
│   │   ├── Measurements.tsx        # Measurement form
│   │   ├── Orders.tsx              # Orders list
│   │   ├── NewOrder.tsx            # Create new order
│   │   ├── OrderDetails.tsx        # Order details view
│   │   ├── Billing.tsx             # Billing & invoices
│   │   ├── Inventory.tsx           # Inventory management
│   │   ├── Reports.tsx             # Analytics & reports
│   │   └── NotFound.tsx            # 404 page
│   ├── routes.tsx                  # Route configuration
│   └── App.tsx                     # Main app component
└── styles/
    └── theme.css                   # Theme configuration
```

## 🎨 Design Features

- **Modern UI**: Clean, professional interface with gradient accents
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Color Scheme**:
  - Primary: Indigo (#6366f1)
  - Secondary: Purple (#8b5cf6)
  - Success: Green (#10b981)
  - Warning: Amber (#f59e0b)
  - Danger: Red (#ef4444)
- **Smooth Animations**: Hover effects and transitions
- **Card-based Layouts**: Clean separation of content
- **Data Visualization**: Interactive charts and graphs

## 🔑 Key Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Dashboard | Main overview with stats and charts |
| `/customers` | Customers | Customer list with search |
| `/customers/add` | Add Customer | New customer form |
| `/customers/:id` | Customer Details | Individual customer view |
| `/measurements/:customerId` | Measurements | Body measurement form |
| `/orders` | Orders | Order list and management |
| `/orders/new` | New Order | Create new order form |
| `/orders/:id` | Order Details | Order details and timeline |
| `/billing` | Billing | Invoices and payments |
| `/inventory` | Inventory | Fabric stock management |
| `/reports` | Reports | Analytics and insights |

## 📊 Dashboard Metrics

- **Total Customers**: Track customer database size
- **Active Orders**: Current ongoing orders
- **Pending Orders**: Orders awaiting action
- **Completed Today**: Daily completion tracking
- **Revenue Trends**: 6-month performance chart
- **Recent Orders**: Latest 5 orders with quick view

## 💼 Order Workflow

1. **Customer Registration**: Add customer with contact details
2. **Measurement Taking**: Capture body measurements
3. **Order Creation**: Create order with item details, fabric, and delivery date
4. **Payment Collection**: Record advance and total amount
5. **Order Processing**: Track through multiple stages
6. **Delivery**: Mark as ready and complete
7. **Invoice Generation**: Generate and manage invoices

## 🎯 Item Types Supported

- Shirts
- Pants
- Suits (2-piece, 3-piece)
- Sherwanis (Wedding wear)
- Blazers
- Kurta Pajama
- Salwar Suits
- Lehengas
- Saree Blouses
- Custom items

## 📈 Analytics Capabilities

- **Revenue Tracking**: Monthly revenue trends
- **Order Analytics**: Order volume over time
- **Customer Insights**: Top customers by orders and spending
- **Inventory Analysis**: Fabric usage patterns
- **Item Distribution**: Popular item types
- **Performance KPIs**: Key business metrics

## 🔒 Data Models

### Customer
- ID, Name, Phone, Email
- Address (Street, City, State, Pincode)
- Join Date, Total Orders, Total Spent
- Measurements
- Order History

### Order
- Order ID, Customer Reference
- Item Type, Fabric, Quantity
- Order Date, Delivery Date
- Status, Priority
- Measurements
- Payment Details (Total, Advance, Balance)
- Timeline/Status History
- Special Notes

### Inventory Item
- Fabric ID, Name
- Category, Color
- Quantity, Unit
- Minimum Stock Level
- Price per Unit
- Supplier Information
- Last Restock Date

### Invoice
- Invoice ID, Order Reference
- Customer Details
- Date, Due Date
- Amount (Total, Paid, Balance)
- Payment Status

## 🎨 Color Status Indicators

- **Blue**: In Progress
- **Yellow**: Measurement/Pending
- **Green**: Ready/Paid/Completed
- **Red**: Low Stock/Overdue/High Priority
- **Gray**: Delivered/Inactive

## 🚀 Getting Started

The system is ready to use! All pages are functional with sample data. Navigate using the sidebar menu.

## 📝 Sample Data Included

- 6 sample customers
- 5 sample orders with different statuses
- 6 fabric inventory items
- 5 sample invoices
- Analytics data for charts

## 🎉 Key Highlights

✅ **Complete Business Solution**: Covers all aspects of tailoring business
✅ **User-Friendly Interface**: Intuitive navigation and design
✅ **Real-time Tracking**: Monitor orders and inventory
✅ **Detailed Analytics**: Make data-driven decisions
✅ **Scalable Architecture**: Easy to extend and customize
✅ **Responsive Design**: Works on all devices
✅ **Professional Look**: Modern, clean interface

## 🔄 Future Enhancement Ideas

- Customer SMS/Email notifications
- WhatsApp integration for updates
- Multi-user support with roles
- Barcode generation for orders
- Payment gateway integration
- Cloud storage for customer photos
- Multi-language support
- Mobile app version
- Appointment scheduling
- Customer loyalty program

---

**Built with ❤️ for tailoring businesses**
