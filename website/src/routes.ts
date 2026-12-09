import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { HomePage } from "./pages/HomePage";
import { BookingMainPage } from "./pages/BookingMainPage";
import { BookingDetailsPage } from "./pages/BookingPage";
import { MyBookingsPage } from "./pages/MyBookingsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AccountInfoPage } from "./pages/AccountInfoPage";
import { SupportPage } from "./pages/SupportPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { LandingPage } from "./pages/LandingPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { ModernWebDevelopment } from "./pages/articles/ModernWebDevelopment";
import { MobileAppTrends } from "./pages/articles/MobileAppTrends";
import { DigitalTransformation } from "./pages/articles/DigitalTransformation";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/modern-web-development",
    Component: ModernWebDevelopment,
  },
  {
    path: "/blog/mobile-app-trends",
    Component: MobileAppTrends,
  },
  {
    path: "/blog/digital-transformation",
    Component: DigitalTransformation,
  },
  {
    path: "/contact",
    Component: ContactPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/forgot-password",
    Component: ForgotPasswordPage,
  },
  {
    path: "/app",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "booking", Component: BookingMainPage },
      { path: "booking/:serviceId", Component: BookingDetailsPage },
      { path: "my-bookings", Component: MyBookingsPage },
      { path: "profile", Component: ProfilePage },
      { path: "account-info", Component: AccountInfoPage },
      { path: "support", Component: SupportPage },
      { path: "terms", Component: TermsPage },
      { path: "privacy", Component: PrivacyPage },
      { path: "*", Component: HomePage },
    ],
  },
]);