import { Suspense, useEffect } from "react";
import { Router, Route, Switch } from "wouter";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Home from "@/pages/Home";
import { animateNavigation, lazyPage, preloadPages } from "@/lib/navigation";

const ServicesPage = lazyPage("/services", () => import("@/pages/ServicesPage"));
const ServicePage = lazyPage("/services/:slug", () => import("@/pages/ServicePage"));
const ProcessPage = lazyPage("/process", () => import("@/pages/ProcessPage"));
const ContactPage = lazyPage("/contact", () => import("@/pages/ContactPage"));
const AboutPage = lazyPage("/about", () => import("@/pages/About"));
const PrivacyPolicy = lazyPage("/privacy-policy", () => import("@/pages/PrivacyPolicy"));
const TermsAndConditions = lazyPage("/terms-conditions", () => import("@/pages/TermsAndConditions"));
const NotFound = lazyPage("*", () => import("@/pages/not-found"));

export default function App() {
  useEffect(preloadPages, []);

  return (
    <Router aroundNav={animateNavigation}>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <Suspense fallback={<div className="loading" />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/services" component={ServicesPage} />
          <Route path="/services/:slug" component={ServicePage} />
          <Route path="/process" component={ProcessPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/terms-conditions" component={TermsAndConditions} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
      <Footer />
    </Router>
  );
}
