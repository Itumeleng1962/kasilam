import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/root-layout";
import { DashboardLayout } from "./layouts/dashboard-layout";
import { HomePage } from "./pages/home-page";
import { MarketplacePage } from "./pages/marketplace-page";
import { BusinessDirectoryPage } from "./pages/business-directory-page";
import { AboutPage } from "./pages/about-page";
import { InvestorPage } from "./pages/investor-page";
import { ContactPage } from "./pages/contact-page";
import { SupportPage } from "./pages/support-page";
import { ProductBrowsePage } from "./pages/product-browse-page";
import { ProductDetailPage } from "./pages/product-detail-page";
import { CartPage } from "./pages/cart-page";
import { CheckoutPage } from "./pages/checkout-page";
import { OrderTrackingPage } from "./pages/order-tracking-page";
import { BusinessOnboardingPage } from "./pages/business-onboarding-page";
import { StoreDashboardPage } from "./pages/store-dashboard-page";
import { ProductManagementPage } from "./pages/product-management-page";
import { AnalyticsDashboardPage } from "./pages/analytics-dashboard-page";
import { OrderManagementPage } from "./pages/order-management-page";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "marketplace", Component: MarketplacePage },
      { path: "directory", Component: BusinessDirectoryPage },
      { path: "about", Component: AboutPage },
      { path: "investors", Component: InvestorPage },
      { path: "contact", Component: ContactPage },
      { path: "support", Component: SupportPage },
      { path: "products", Component: ProductBrowsePage },
      { path: "product/:id", Component: ProductDetailPage },
      { path: "cart", Component: CartPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "orders/:id", Component: OrderTrackingPage },
    ],
  },
  {
    path: "/business",
    Component: DashboardLayout,
    children: [
      { path: "onboarding", Component: BusinessOnboardingPage },
      { path: "dashboard", Component: StoreDashboardPage },
      { path: "products", Component: ProductManagementPage },
      { path: "analytics", Component: AnalyticsDashboardPage },
      { path: "orders", Component: OrderManagementPage },
    ],
  },
]);
