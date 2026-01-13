"use client";
import {
  Target,
  MessageSquare,
  TrendingUp,
  Zap,
  BarChart3,
  ArrowRight,
  CheckCircle,
  CircleCheck,
  Star,
  Globe,
  Link as LinkIcon,
  Sparkles,
  DollarSign,
  Rocket,
  Shield,
  Award,
  Menu,
  X,
  ChevronRight,
  CirclePercent,
  Clock,
  Dumbbell,
  WandSparkles,
  Check,
} from "lucide-react";
import SEOHead from "../components/SEOHead";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import LeadDiscoveryGraphic from "../components/LeadDiscoveryGraphic";
import PostGenerationGraphic from "../components/PostGenerationGraphic";
import ViralTemplatesGraphic from "../components/ViralTemplatesGraphic";
import ComplianceGraphic from "../components/ComplianceGraphic";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

// Import all images and videos for immediate loading
import heroBackgroundImage from "/src/assets/herobg.webp";
import backgroundTextureImage from "/src/assets/background.webp";
import macbookImage from "/src/assets/macbook.webp";
import postsVideo from "/src/assets/posts.webm";
import templatesVideo from "/src/assets/templates.webm";
import karmaVideo from "/src/assets/karma.webm";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, filter: "blur(1px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(1px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9, filter: "blur(1px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const slideInFromLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const slideInFromRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function HomePage() {
  const navigate = useNavigate();
  const { user, loading, onboardingComplete, onboardingStatusLoading } =
    useAuth();
  const [showDeferred, setShowDeferred] = useState(false);

  useEffect(() => {
    // Force scroll to top immediately when component mounts
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Also try to prevent scroll restoration
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    // Defer below-the-fold sections until idle to reduce main-thread work
    const idleCb = (cb) =>
      window.requestIdleCallback
        ? window.requestIdleCallback(cb, { timeout: 1200 })
        : setTimeout(cb, 600);
    const cancelIdle = (id) =>
      window.cancelIdleCallback
        ? window.cancelIdleCallback(id)
        : clearTimeout(id);
    const id = idleCb(() => setShowDeferred(true));
    return () => cancelIdle(id);
  }, []);

  // RootRedirect controls redirection for '/'. Avoid duplicating that logic here.

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handlePrimaryCta = () => {
    if (!user || loading) return navigate("/signup");
    if (onboardingComplete) return navigate("/dashboard");
    return navigate("/onboarding");
  };

  const handleSecondaryCta = () => {
    if (!user || loading) return navigate("/signin");
    if (onboardingComplete) return navigate("/onboarding");
    return navigate("/dashboard");
  };

  return (
    <>
      <SEOHead
        title="AI-Powered Reddit Lead Generation for SaaS & Startups"
        description="Generate qualified leads from Reddit with AI. Find people actively seeking solutions like yours, get personalized comments, and convert Reddit discussions into customers. Perfect for SaaS founders and startups."
        keywords="reddit lead generation, SaaS marketing, startup marketing, AI lead generation, reddit marketing, B2B leads, product marketing, customer acquisition, reddit automation, lead finding, reddit sales, social media lead generation, content marketing automation"
        url="https://zenith44.com"
        image="https://zenith44.com/og-image.png"
        preloadImages={['/src/assets/herobg.webp']}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Zenith44",
            description:
              "AI-powered Reddit lead generation platform for SaaS and startups",
            url: "https://zenith44.com",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://zenith44.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Zenith44",
            url: "https://zenith44.com",
            logo: "https://zenith44.com/og-image.png",
            sameAs: [
              "https://www.tiktok.com/@zenith44.com",
              "https://www.instagram.com/zenith44.com",
              "https://www.youtube.com/@Zenith44-co",
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Zenith44",
            applicationCategory: "BusinessApplication",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              ratingCount: "127",
            },
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
            operatingSystem: "Web Browser",
            description:
              "AI-powered Reddit lead generation platform that helps SaaS companies and startups find qualified leads, generate engaging content, and automate Reddit marketing.",
            featureList: [
              "AI-powered lead discovery",
              "Real-time Reddit monitoring",
              "Personalized comment generation",
              "Viral content templates",
              "Karma building automation",
              "24/7 lead monitoring for premium users",
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is there a free plan available?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! We offer a completely free plan that includes basic lead generation features, limited lead discovery, and access to our core platform. You can start generating leads immediately without any cost or credit card required.",
                },
              },
              {
                "@type": "Question",
                name: "How does Karma Builder work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Karma Builder is our AI-powered tool that helps you build genuine Reddit presence and credibility. It generates relevant comments and posts for karma building so you establish a legitimate presence before engaging with potential leads.",
                },
              },
              {
                "@type": "Question",
                name: "Will I get banned from Reddit?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Zenith44 operates within Reddit's guidelines and uses only publicly available data. We don't automate posting, messaging, or any actions that could violate terms of service. Our tools are designed for research and lead discovery.",
                },
              },
              {
                "@type": "Question",
                name: "How does Zenith44 actually work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Zenith44 scans Reddit conversations in real time to identify people actively discussing problems your product or service can solve. We use AI to analyze intent, engagement patterns, and buying signals to find high-quality leads.",
                },
              },
              {
                "@type": "Question",
                name: "How are the posts generated?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Our AI analyzes trending topics, viral content patterns, and your audience's interests to generate post ideas and templates. You maintain full control over the final content.",
                },
              },
              {
                "@type": "Question",
                name: "How quickly can I start seeing results?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Most users start finding qualified leads within the first 2–6 hours. Results typically improve after the first week as you leverage post generator, viral templates, and karma building tools.",
                },
              },
            ],
          },
        ]}
      />
      <div className="min-h-screen bg-white">
        <Navigation />

        {/* Hero Section with Floating Elements */}
        <section className="pt-20 pb-6 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background Texture for Hero Section */}
          <div className="absolute inset-0 w-full h-full">
            <picture>
              <source srcSet={heroBackgroundImage} type="image/webp" />
              <img
                src={heroBackgroundImage}
                alt=""
                className="w-full h-full object-cover"
                aria-hidden="true"
                decoding="async"
                width="1920"
                height="1080"
                sizes="100vw"
              />
            </picture>
          </div>

          <div className="relative z-10">
            <div className="max-w-7xl mx-auto">
              <motion.div
                className="text-center"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div
                  className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-300 rounded-full text-sm font-medium shadow-sm"
                  variants={itemVariants}
                >
                  <Rocket className="w-4 h-4 mr-2" />
                  AI-Powered Lead Generation
                </motion.div>
                <motion.h1
                  className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight tracking-tighter"
                  variants={itemVariants}
                >
                  Get Your Product <br /> in Front of the Right People <br />{" "}
                  
                </motion.h1>
                <motion.p
                  className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed px-4 tracking-tight"
                  variants={itemVariants}
                >
                  Every tool can help you build shit with AI. 
                  We help you show up where it matters.
                  From engagement to virality, we handle the hard part - getting you your next customers.
                </motion.p>
                <motion.div
                  className="flex justify-center items-center mb-12"
                  variants={itemVariants}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <button
                      className="bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 pl-5 pr-3 py-2 text-base font-medium rounded-lg flex items-center justify-center"
                      onClick={handlePrimaryCta}
                    >
                      {!loading && user
                        ? !onboardingStatusLoading && !onboardingComplete
                          ? "Continue Onboarding"
                          : "Go to Dashboard"
                        : "Find your next users"}
                      <ChevronRight className="ml-2 w-4 h-4" />
                    </button>
                  </motion.div>
                </motion.div>
                <motion.div
                  className="hidden sm:flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-500"
                  variants={itemVariants}
                >
                  <motion.div
                    className="flex items-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    AI-powered insights
                  </motion.div>
                  <motion.div
                    className="flex items-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Instant results
                  </motion.div>
                  <motion.div
                    className="flex items-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Free plan available
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Hero Laptop Mockup with Enhanced Styling */}
        <motion.section
          className="pb-4 px-4 sm:px-6 lg:px-8 relative"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Background Texture */}
          <div className="absolute inset-x-0 -top-10 w-full h-full opacity-30">
            <img
              src={backgroundTextureImage}
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              width="1920"
              height="1080"
              style={{ minHeight: "600px" }}
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center relative">
              {/* Upward orange glow with subtle noise behind the laptop */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 flex justify-center items-start z-0"
              >
                <div
                  className="w-[min(1600px,95vw)] h-[500px] -translate-y-20 rounded-full blur-[120px] opacity-30"
                  style={{
                    background:
                      "radial-gradient(75% 80% at 50% 0%, rgba(255,193,7,0.5) 0%, rgba(255,152,0,0.35) 25%, rgba(251,146,60,0.25) 50%, rgba(244,63,94,0.15) 70%, transparent 85%)",
                  }}
                />
              </div>
              <motion.img
                src={macbookImage}
                alt="Zenith44 AI Platform Preview"
                className="relative z-10 mx-auto max-w-full h-auto"
                style={{ maxHeight: "1000px" }}
                decoding="async"
                width="1600"
                height="1000"
                sizes="(min-width: 1024px) 900px, 90vw"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </motion.section>

        {/* Core Features Section (deferred render to reduce FCP/TBT) */}
        {showDeferred && (
          <section
            id="features"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 relative"
          >
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
            <div className="max-w-7xl mx-auto">
              <motion.div
                className="text-center mb-16 pt-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.h2
                  className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tighter"
                  variants={itemVariants}
                >
                  Everything you need to reach your audience
                </motion.h2>
                <motion.p
                  className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4 tracking-tight"
                  variants={itemVariants}
                >
                  From lead discovery to customer conversion, we've got you
                  covered
                </motion.p>
              </motion.div>

              <div className="space-y-24">
                {[
                  {
                    icon: MessageSquare,
                    title: "Say the right thing, the first time",
                    description:
                      "We turn your product into scroll-stopping content that feels native and hits the right pain points—every time.",
                    bullets: [
                      "Custom-written posts based on your audience and product",
                      "Crafted to resonate—not just fill space",
                      "Built to drive replies, clicks, and conversions",
                    ],
                    demoPlaceholder: "Post Generation Preview",
                  },
                  {
                    icon: TrendingUp,
                    title: "Steal the structure of what already works",
                    description:
                      "We studied the posts that take off—and turned them into plug-and-play templates that don't miss.",
                    bullets: [
                      "Format, tone, and flow based on proven hits",
                      "Just fill in your product and hit go",
                      "Optimized to be shareable and actionable",
                    ],
                    demoPlaceholder: "Viral Templates Preview",
                  },
                  {
                    icon: Shield,
                    title: "Fit in before you stand out",
                    description:
                      "We help you build an active Reddit presence—so when you post, people listen.",
                    bullets: [
                      "Karma builder to boost your credibility",
                      "Avoid low-effort bans and buried posts",
                      "Show up like someone worth listening to",
                    ],
                    demoPlaceholder: "Karma Builder Preview",
                  },
                  {
                    icon: Zap,
                    title: "The internet talks. We listen.",
                    description:
                      "We scan Reddit 24/7 to surface buying signals, pain points, and leads you can act on right now.",
                    bullets: [
                      "Real-time alerts when someone needs what you're building",
                      "Targeted threads you can reply to—or use for messaging",
                      "Find high-intent users before your competitors do",
                    ],
                    demoPlaceholder: "Lead Engine Preview",
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className={`grid lg:grid-cols-5 gap-16 items-center pb-20 ${
                      index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                    } ${index < 3 ? "border-b-2 border-gray-200" : ""}`}
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    {/* Content */}
                    <div
                      className={`${
                        index % 2 === 1
                          ? "lg:col-start-4 lg:col-span-2"
                          : "lg:col-span-2"
                      }`}
                    >
                      <h3 className="text-3xl font-bold text-gray-900 mb-4 tracking-tighter">
                        {feature.title}
                      </h3>
                      <p className="text-lg text-gray-600 mb-6 leading-relaxed tracking-tight">
                        {feature.description}
                      </p>
                      <ul className="space-y-3">
                        {feature.bullets.map((bullet, bulletIndex) => (
                          <li key={bulletIndex} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Demo Placeholder */}
                    <div
                      className={`${
                        index % 2 === 1
                          ? "lg:col-start-1 lg:col-span-3"
                          : "lg:col-span-3"
                      }`}
                    >
                      {index === 0 ? (
                        // Posts feature video for the first feature
                        <motion.div
                          className="bg-white rounded-xl border border-gray-200 shadow-lg p-4 w-full flex items-center justify-center overflow-hidden"
                          style={{ aspectRatio: "16 / 9" }}
                        >
                          <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover rounded-lg"
                          >
                            <source src={postsVideo} type="video/webm" />
                            Your browser does not support the video tag.
                          </video>
                        </motion.div>
                      ) : index === 1 ? (
                        // Viral Templates feature video for the second feature
                        <motion.div
                          className="bg-white rounded-xl border border-gray-200 shadow-lg p-4 w-full flex items-center justify-center overflow-hidden"
                          style={{ aspectRatio: "16 / 9" }}
                        >
                          <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover rounded-lg"
                          >
                            <source src={templatesVideo} type="video/webm" />
                            Your browser does not support the video tag.
                          </video>
                        </motion.div>
                      ) : index === 2 ? (
                        // Karma Builder feature video for the third feature
                        <motion.div
                          className="bg-white rounded-xl border border-gray-200 shadow-lg p-4 w-full flex items-center justify-center overflow-hidden"
                          style={{ aspectRatio: "16 / 9" }}
                        >
                          <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover rounded-lg"
                          >
                            <source src={karmaVideo} type="video/webm" />
                            Your browser does not support the video tag.
                          </video>
                        </motion.div>
                      ) : (
                        // Regular preview placeholder for other features
                        <motion.div
                          className="bg-white rounded-xl border border-gray-200 shadow-lg p-8 w-full flex items-center justify-center"
                          style={{ aspectRatio: "16 / 9" }}
                        >
                          <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                              <feature.icon className="w-8 h-8 text-orange-500" />
                            </div>
                            <p className="text-gray-500 font-medium">
                              {feature.demoPlaceholder}
                            </p>
                            <p className="text-sm text-gray-400 mt-2">
                              Preview video coming soon
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Features Overview Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <motion.div
              className="text-center mb-12"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div
                className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-300 rounded-full text-sm font-medium shadow-sm"
                variants={itemVariants}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Platform Features
              </motion.div>
              <motion.h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 tracking-tighter"
                variants={itemVariants}
              >
                What Zenith44 Delivers
              </motion.h2>
              <motion.p
                className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4 tracking-tight"
                variants={itemVariants}
              >
                From lead discovery to customer conversion, our comprehensive
                suite has you covered
              </motion.p>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Feature 1: Lead Discovery */}
              <motion.div
                className="bg-white rounded-lg border border-gray-200 overflow-hidden h-80"
                variants={itemVariants}
              >
                <div className="flex items-start h-full">
                  <div
                    className="flex-1 p-6 pr-8 h-full flex flex-col justify-start pt-8"
                    style={{ width: "60%" }}
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">
                      Real-Time Lead Discovery
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-5 tracking-tight text-base">
                      Surface relevant Reddit discussions where people are
                      talking about problems your product solves. Our AI helps
                      you spot intent and context so you can join the right
                      conversations.
                    </p>

                    {/* Checkmarks */}
                    <div className="space-y-2.5">
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          We monitor relevant subreddits for high-intent
                          discussions
                        </span>
                      </motion.div>
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          Intent-based targeting with sentiment analysis
                        </span>
                      </motion.div>
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          AI response generation tailored to context
                        </span>
                      </motion.div>
                    </div>
                  </div>

                  <div
                    className="flex-shrink-0 p-2 h-full flex items-center"
                    style={{ width: "40%" }}
                  >
                    <div className="bg-white rounded-md border border-gray-200 w-full h-full flex items-center justify-center">
                      <LeadDiscoveryGraphic />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Feature 2: Post Generation */}
              <motion.div
                className="bg-white rounded-lg border border-gray-200 overflow-hidden h-80"
                variants={itemVariants}
              >
                <div className="flex items-start h-full">
                  <div
                    className="flex-1 p-6 pr-8 h-full flex flex-col justify-start pt-8"
                    style={{ width: "60%" }}
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">
                      Smart Post Generation
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-5 tracking-tight text-base">
                      Create helpful, native-sounding comments and posts for
                      Reddit. You keep full control over what gets posted.
                    </p>

                    {/* Checkmarks */}
                    <div className="space-y-2.5">
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          AI-powered post generation that sells
                        </span>
                      </motion.div>
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          Pain-point focused content that adds value
                        </span>
                      </motion.div>
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          Clear, conversion-minded copy without gimmicks
                        </span>
                      </motion.div>
                    </div>
                  </div>

                  <div
                    className="flex-shrink-0 p-2 h-full flex items-center"
                    style={{ width: "40%" }}
                  >
                    <div className="bg-white rounded-md border border-gray-200 w-full h-full flex items-center justify-center">
                      <PostGenerationGraphic />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Feature 3: Viral Templates */}
              <motion.div
                className="bg-white rounded-lg border border-gray-200 overflow-hidden h-80"
                variants={itemVariants}
              >
                <div className="flex items-start h-full">
                  <div
                    className="flex-1 p-6 pr-8 h-full flex flex-col justify-start pt-8"
                    style={{ width: "60%" }}
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">
                      Viral Templates
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-5 tracking-tight text-base">
                      Use proven Reddit-friendly formats designed to spark
                      discussion and shares—then tailor them to your product and
                      audience.
                    </p>

                    {/* Checkmarks */}
                    <div className="space-y-2.5">
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          Data-backed templates inspired by successful posts
                        </span>
                      </motion.div>
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          Engagement-optimized structure for each subreddit
                        </span>
                      </motion.div>
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          Easy to customize for your tone and context
                        </span>
                      </motion.div>
                    </div>
                  </div>

                  <div
                    className="flex-shrink-0 p-2 h-full flex items-center"
                    style={{ width: "40%" }}
                  >
                    <div className="bg-white rounded-md border border-gray-200 w-full h-full flex items-center justify-center">
                      <ViralTemplatesGraphic />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Feature 4: Compliance & Safety */}
              <motion.div
                className="bg-white rounded-lg border border-gray-200 overflow-hidden h-80"
                variants={itemVariants}
              >
                <div className="flex items-start h-full">
                  <div
                    className="flex-1 p-6 pr-8 h-full flex flex-col justify-start pt-8"
                    style={{ width: "60%" }}
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">
                      Compliance & Safety
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-5 tracking-tight text-base">
                      Stay within Reddit’s rules. We don’t automate posting or
                      DMs—our tools help you craft TOS-friendly content so your
                      posts feel natural and compliant.
                    </p>

                    {/* Checkmarks */}
                    <div className="space-y-2.5">
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          Guidance to follow Reddit TOS and community norms
                        </span>
                      </motion.div>
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          You control pace and posting—no automated actions
                        </span>
                      </motion.div>
                      <motion.div
                        className="flex items-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Check className="w-3 h-3 text-gray-500" />
                        </div>
                        <span className="text-gray-700 text-base">
                          Practical tips to keep engagement helpful and
                          non-spammy
                        </span>
                      </motion.div>
                    </div>
                  </div>

                  <div
                    className="flex-shrink-0 p-2 h-full flex items-center"
                    style={{ width: "40%" }}
                  >
                    <div className="bg-white rounded-md border border-gray-200 w-full h-full flex items-center justify-center">
                      <ComplianceGraphic />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* How It Works - Linear-inspired Design (deferred) */}
        {showDeferred && (
          <section
            id="how-it-works"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white relative"
          >
            {/* Background blend to pricing section */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-gray-50 pointer-events-none"></div>
            <div className="max-w-5xl mx-auto">
              <motion.div
                className="text-center mb-20 pt-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.div
                  className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-300 rounded-full text-sm font-medium shadow-sm"
                  variants={itemVariants}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Simple Process
                </motion.div>
                <motion.h2
                  className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tighter"
                  variants={itemVariants}
                >
                  How It Works
                </motion.h2>
                <motion.p
                  className="text-lg text-gray-600 max-w-2xl mx-auto tracking-tight leading-relaxed px-4"
                  variants={itemVariants}
                >
                  From product analysis to lead generation in just 3 simple
                  steps. Our AI handles the heavy lifting while you focus on
                  closing deals.
                </motion.p>
              </motion.div>

              <motion.div
                className="space-y-12 sm:space-y-16 relative"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                {[
                  {
                    number: "01",
                    title: "Enter Your Product",
                    description:
                      "Input your product URL and our AI instantly analyzes your target audience, problems solved, and creates the perfect positioning strategy.",
                  },
                  {
                    number: "02",
                    title: "We Find Your Leads",
                    description:
                      "We scan Reddit 24/7 to surface people actively seeking solutions like yours, then provide optimized engagement strategies.",
                  },
                  {
                    number: "03",
                    title: "Interact and Convert",
                    description:
                      "Engage with your found leads using AI-generated, personalized responses that build relationships and convert prospects into customers.",
                  },
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{
                      duration: 0.6,
                      ease: "easeOut",
                      delay: index * 0.15,
                    }}
                  >
                    {/* Desktop Layout - Hidden on Mobile */}
                    <div className="hidden sm:block">
                      {/* Step Number */}
                      <div className="absolute -left-4 top-0 px-4">
                        <span className="text-7xl font-bold text-gray-200 group-hover:text-gray-300 transition-colors duration-300">
                          {step.number}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="ml-24 pl-8 transition-colors duration-300">
                        <div className="mb-4">
                          <h3 className="text-2xl font-semibold text-gray-900 mb-3 tracking-tighter">
                            {step.title}
                          </h3>
                          <p className="text-lg text-gray-600 leading-relaxed tracking-tight">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Layout - Step Number Above Text */}
                    <div className="sm:hidden text-center mb-6">
                      <span className="text-7xl font-bold text-gray-200">
                        {step.number}
                      </span>
                    </div>
                    <div className="sm:hidden text-center mb-6">
                      <h3 className="text-2xl font-semibold text-gray-900 mb-3 tracking-tighter">
                        {step.title}
                      </h3>
                      <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                        {step.description}
                      </p>
                    </div>

                    {/* Subtle background highlight on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl -z-10"></div>

                    {/* Simple horizontal divider between steps (except for the last step) */}
                    {index < 2 && (
                      <div className="w-full h-px bg-gray-200 mt-8 sm:mt-10"></div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Pricing Section (deferred) */}
        {showDeferred && (
          <section
            id="pricing"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 relative"
          >
            {/* Background blend from how it works section */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-50 to-gray-50 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto">
              <motion.div
                className="text-center mb-16 pt-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.div
                  className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-300 rounded-full text-sm font-medium shadow-sm"
                  variants={itemVariants}
                >
                  <CirclePercent className="w-4 h-4 mr-2" />
                  Transparent Pricing
                </motion.div>
                <motion.h2
                  className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tighter"
                  variants={itemVariants}
                >
                  Simple, Transparent Pricing
                </motion.h2>
                <motion.p
                  className="text-lg text-gray-600 max-w-2xl mx-auto tracking-tight"
                  variants={itemVariants}
                >
                  Start generating leads today with our powerful AI platform
                </motion.p>
              </motion.div>

              <motion.div
                className="grid grid-cols-1 gap-8 max-w-md mx-auto"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                {/* Premium Plan */}
                <div
                  className="bg-gradient-to-r from-slate-800 via-slate-900 to-black rounded-2xl border border-slate-700/30 hover:border-slate-600/40 transition-all duration-300 relative p-8 shadow-xl hover:shadow-2xl flex flex-col"
                >
                  {/* Subtle gradient overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent rounded-2xl pointer-events-none"></div>

                  <div className="mb-6 relative z-10">
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      Premium
                    </h3>
                    <p className="text-sm text-gray-300 mb-6">
                      Everything you need to generate leads at scale
                    </p>
                    <div className="mb-6">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl font-bold text-gray-400 line-through opacity-60">
                          $29
                        </span>
                        <span className="text-5xl font-bold text-white">
                          $19
                        </span>
                        <span className="text-sm text-gray-300">
                          / month
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-8 relative z-10">
                    <Button
                      size="lg"
                      className="w-full bg-white text-gray-900 hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 font-semibold"
                      onClick={handlePrimaryCta}
                    >
                      {user && !loading
                        ? "Manage Plan"
                        : "Get Started"}
                    </Button>
                  </div>

                  <ul className="space-y-4 flex-grow relative z-10">
                    {[
                      {
                        text: "24/7 Lead Monitoring",
                        tooltip: "<div class='text-sm font-bold mb-2 text-white'>Expect 100-120 high intent leads daily</div>Zenith44 continuously scans Reddit 24/7 to identify potential customers discussing your product or industry. Our AI automatically detects relevant conversations, analyzes sentiment, and delivers qualified leads directly to your dashboard. Never miss an opportunity again with round-the-clock monitoring across thousands of subreddits.",
                        isHighImpact: true
                      },
                      {
                        text: "Unlimited AI Comments & DM",
                        tooltip: "Generate unlimited, contextually relevant AI comments and DMs for Reddit engagement. Our advanced AI understands conversation context, maintains natural tone, and creates both public comments and private messages that add genuine value to discussions. Perfect for building authority, answering questions, and engaging with your target audience authentically.",
                        isHighImpact: true
                      },
                      {
                        text: "Unlimited AI Posts",
                        tooltip: "Create unlimited AI-generated posts designed to go viral on Reddit. Our AI analyzes successful post patterns, understands subreddit culture, and generates engaging content that resonates with your target audience. From educational posts to entertaining content, maximize your reach and engagement.",
                        isHighImpact: true
                      },
                      {
                        text: "Karma Builder",
                        tooltip: "Build your Reddit karma strategically with AI-powered engagement. Get ready-made comments for viral posts to gain karma and points quickly. Our system analyzes high-performing posts and generates contextually relevant comments that are likely to receive upvotes. Increase your account credibility and unlock posting privileges in restricted subreddits."
                      },
                      {
                        text: "Viral Templates",
                        tooltip: "Access to a comprehensive library of proven viral post templates and strategies. Based on analysis of thousands of successful Reddit posts, these templates are optimized for maximum engagement. Includes templates for different industries, post types, and engagement goals to help you create content that consistently performs well."
                      },
                      {
                        text: "Priority Support",
                        tooltip: "Get priority customer support with faster response times and dedicated assistance. Our support team understands the platform inside and out, providing expert guidance on Reddit marketing strategies, technical issues, and optimization tips. Get the help you need when you need it most."
                      },
                      ].map((feature, index) => (
                        <li
                          key={`feature-${index}`}
                          className={`flex items-center group relative pb-3 ${index < 3 ? 'border-b border-yellow-500/50 mb-3' : ''}`}
                        >
                          <CircleCheck className="w-5 h-5 mr-3 flex-shrink-0 text-white" />
                          <span className="text-sm flex items-center justify-between w-full relative z-10 text-gray-300">
                            <span>
                              {feature.text}
                            </span>
                            <div className="relative">
                              <div className="w-5 h-5 rounded-full border text-white text-xs font-medium flex items-center justify-center cursor-help transition-all duration-200 bg-slate-700/30 border-slate-600 hover:bg-slate-700/50">
                                i
                              </div>
                              <div className="absolute bottom-full right-0 mb-2 px-4 py-3 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-80 shadow-lg" style={{ zIndex: 99999 }}>
                                <div 
                                  className="text-left leading-relaxed"
                                  style={{ zIndex: 100000, position: 'relative' }}
                                  dangerouslySetInnerHTML={{ __html: feature.tooltip }}
                                />
                                <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                              </div>
                            </div>
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Social Proof with Enhanced Cards (deferred) */}
        {showDeferred && (
          <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto">
              <motion.div
                className="text-center mb-16"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.div
                  className="inline-flex items-center px-3 py-1 mb-4 bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-300 rounded-full text-sm font-medium"
                  variants={itemVariants}
                >
                  <Star className="w-4 h-4 mr-2" />
                  Customer Success
                </motion.div>
                <motion.h2
                  className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tighter"
                  variants={itemVariants}
                >
                  Trusted by Growth-Focused Entrepreneurs
                </motion.h2>
              </motion.div>
              <motion.div
                className="grid md:grid-cols-3 gap-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                {[
                  {
                    quote:
                      "This tool completely transformed how I generate leads. I went from spending hours manually searching to getting qualified leads in minutes.",
                    name: "John Smith",
                    role: "SaaS Founder",
                    image:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                  },
                  {
                    quote:
                      "The karma builder feature is genius. I built authentic engagement and never got flagged as spam. My conversion rate increased by 300%.",
                    name: "Maria Rodriguez",
                    role: "E-commerce Owner",
                    image:
                      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
                  },
                  {
                    quote:
                      "The AI-generated comments are so natural, nobody can tell they're automated. I'm getting more leads than ever before.",
                    name: "David Lee",
                    role: "Digital Marketer",
                    image:
                      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
                  },
                ].map((testimonial, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-300 p-8 shadow-sm hover:shadow-md relative flex flex-col"
                    variants={itemVariants}
                  >
                    <p className="text-gray-600 mb-6 tracking-tight leading-relaxed flex-grow">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center mt-auto">
                      <div className="w-10 h-10 rounded-full overflow-hidden mr-3 flex-shrink-0">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = `https://ui-avatars.com/api/?name=${testimonial.name}&background=6366f1&color=fff&size=150`;
                          }}
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* FAQ Section (deferred) */}
        {showDeferred && (
          <section
            id="faq"
            className="py-28 px-6 sm:px-8 lg:px-12 bg-white relative"
          >
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-100 to-transparent pointer-events-none"></div>
            <div className="max-w-4xl mx-auto mb-10">
              <motion.div
                className="text-center mb-16"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.div
                  className="inline-flex items-center px-3 py-1 mb-4 bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border border-amber-300 rounded-full text-sm font-medium"
                  variants={itemVariants}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  FAQ
                </motion.div>
                <motion.h2
                  className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 tracking-tighter"
                  variants={itemVariants}
                >
                  Frequently Asked Questions
                </motion.h2>
                <motion.p
                  className="text-base text-gray-600 max-w-2xl mx-auto tracking-tight"
                  variants={itemVariants}
                >
                  Everything you need to know about using Zenith44 for effective
                  marketing
                </motion.p>
              </motion.div>
              <Accordion type="single" collapsible className="w-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="border-b border-gray-200 pb-3 mb-3"
                >
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                      Is there a free plan available?
                    </AccordionTrigger>
                      <AccordionContent className="px-0 pb-0">
                        <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                          Yes! Our <strong>Free Plan</strong> gives you <strong>10 high-quality leads</strong> to get started. 
                          You'll discover <strong>real Reddit posts</strong> from people actively looking for solutions like yours, 
                          complete with <strong>contact information</strong> and <strong>post context</strong>. This lets you test our 
                          lead quality and see the value before upgrading. For <strong>unlimited leads</strong>, <strong>AI-powered engagement</strong>, 
                          and <strong>viral content generation</strong>, upgrade to Premium anytime.
                        </p>
                      </AccordionContent>
                  </AccordionItem>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="border-b border-gray-200 pb-3 mb-3"
                >
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                      How does Karma Builder work?
                    </AccordionTrigger>
                    <AccordionContent className="px-0 pb-0">
                      <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                        Karma Builder is our AI-powered tool that helps you
                        build genuine Reddit presence and credibility. It
                        generates relevant comments and posts for karma
                        building. This helps you establish a legitimate Reddit
                        presence before engaging with potential leads.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="border-b border-gray-200 pb-3 mb-3"
                >
                  <AccordionItem value="item-3">
                    <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                      Will I get banned from Reddit?
                    </AccordionTrigger>
                    <AccordionContent className="px-0 pb-0">
                      <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                        No, you won't get banned. Zenith44 AI operates within
                        Reddit's guidelines and uses only publicly available
                        data. We don't automate posting, messaging, or any
                        actions that could violate terms of service. Our tools
                        are designed for research and lead discovery, not
                        automation of social media actions.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="border-b border-gray-200 pb-3 mb-3"
                >
                  <AccordionItem value="item-4">
                    <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                      How does Zenith44 actually work?
                    </AccordionTrigger>
                    <AccordionContent className="px-0 pb-0">
                      <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                        Zenith44 works by scanning reddit conversations in
                        real-time to identify people actively discussing
                        problems your product or service can solve. We use AI to
                        analyze intent, engagement patterns, and buying signals
                        to find high-quality leads.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="border-b border-gray-200 pb-3 mb-3"
                >
                  <AccordionItem value="item-5">
                    <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                      How are the posts generated?
                    </AccordionTrigger>
                    <AccordionContent className="px-0 pb-0">
                      <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                        Our AI analyzes trending topics, viral content patterns,
                        and your target audience's interests to generate post
                        ideas and templates. The AI studies what makes content
                        go viral in your niche and helps you create posts that
                        are more likely to engage your audience and generate
                        leads. You maintain full control over the final content.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="border-b border-gray-200 pb-3 mb-3"
                >
                  <AccordionItem value="item-6">
                    <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                      How quickly can I start seeing results?
                    </AccordionTrigger>
                    <AccordionContent className="px-0 pb-0">
                      <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                        You'll see <strong>instant value</strong> during the
                        onboarding process where we provide you with{" "}
                        <strong>2-5 qualified leads immediately</strong>. Our
                        post generator and viral templates give you instant
                        access to proven content that drives engagement. Most
                        users start finding additional qualified leads within
                        the first 2 hours of using Zenith44, with results improving
                        significantly after the first week as you leverage all
                        our tools effectively.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              </Accordion>
            </div>
          </section>
        )}

        {/* Enhanced CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden mx-auto">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-black"></div>

          {/* Orange Sun Gradient at Top */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                background: `
                radial-gradient(ellipse 900px 400px at 50% 0%, 
                  rgba(255, 152, 0, 0.4) 0%, 
                  rgba(255, 193, 7, 0.3) 25%, 
                  rgba(251, 146, 60, 0.2) 50%, 
                  rgba(244, 63, 94, 0.1) 75%, 
                  transparent 100%)
              `,
                filter: "contrast(1.2) saturate(1.3)",
              }}
            ></div>
          </div>

          {/* Noise Texture Overlay */}
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                backgroundSize: "200px 200px",
              }}
            ></div>
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center px-4 py-2 mb-6 bg-white/10 text-white border border-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
              <Rocket className="w-4 h-4 mr-2" />
              Ready to Get Started?
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">
              Start reaching the right people
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto tracking-tight">
              Transform your growth strategy with smart, targeted distribution
              that actually works.
            </p>
            <div className="flex justify-center">
              <div>
                <button
                  className="px-8 py-3 bg-white text-gray-900 hover:bg-gray-100 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                  onClick={handlePrimaryCta}
                >
                  {!loading && user
                    ? !onboardingStatusLoading && !onboardingComplete
                      ? "Continue Onboarding"
                      : "Go to Dashboard"
                    : "Try it for free"}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links Section for Aggressive Clustering */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything You Need</h2>
              <p className="text-lg text-gray-600">Complete Reddit lead generation resources</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Pricing Plans</h3>
                <p className="text-gray-600 mb-4">Start free, upgrade when ready. Transparent pricing with 3-day trial.</p>
                <button
                  onClick={() => window.location.href = "/pricing"}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  View Pricing →
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">About Zenith44</h3>
                <p className="text-gray-600 mb-4">Learn about our mission to revolutionize B2B lead generation.</p>
                <button
                  onClick={() => window.location.href = "/about"}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Learn More →
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Reddit Guide</h3>
                <p className="text-gray-600 mb-4">Complete playbook for finding leads on Reddit without spam.</p>
                <button
                  onClick={() => window.location.href = "/guide"}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Read Guide →
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">B2B SaaS Guide</h3>
                <p className="text-gray-600 mb-4">Focused strategy for B2B teams and SaaS companies.</p>
                <button
                  onClick={() => window.location.href = "/b2b-saas-reddit-lead-generation"}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Read Guide →
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
