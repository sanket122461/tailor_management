import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Customers } from "./pages/Customers";
import { CustomerDetails } from "./pages/CustomerDetails";
import { AddCustomer } from "./pages/AddCustomer";
import { Measurements } from "./pages/Measurements";
import { Orders } from "./pages/Orders";
import { OrderDetails } from "./pages/OrderDetails";
import { NewOrder } from "./pages/NewOrder";
import { Billing } from "./pages/Billing";
import { Inventory } from "./pages/Inventory";
import { Reports } from "./pages/Reports";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "customers", Component: Customers },
      { path: "customers/add", Component: AddCustomer },
      { path: "customers/:id", Component: CustomerDetails },
      { path: "measurements/:customerId", Component: Measurements },
      { path: "orders", Component: Orders },
      { path: "orders/new", Component: NewOrder },
      { path: "orders/:id", Component: OrderDetails },
      { path: "billing", Component: Billing },
      { path: "inventory", Component: Inventory },
      { path: "reports", Component: Reports },
      { path: "*", Component: NotFound },
    ],
  },
]);
