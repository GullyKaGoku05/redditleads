import React from "react";
import SEOHead from "../components/SEOHead";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { CircleCheck } from "lucide-react";
import { CirclePercent } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Pricing = () => {
  const navigate = useNavigate();
  const { user, loading, onboardingComplete } = useAuth();

  const handlePrimaryCta = () => {
    if (!user || loading) return navigate("/signup");
    if (onboardingComplete) return navigate("/dashboard");
    return navigate("/onboarding");
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Pricing - Zenith44",
    description:
      "Choose the perfect plan for your Reddit lead generation needs. Premium plan with 3-day free trial available.",
    url: "https://zenith44.com/pricing",
    mainEntity: {
      "@type": "Article",
      name: "Pricing Plans",
      author: {
        "@type": "Organization",
        name: "Zenith44",
      },
    },
  };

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

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Pricing - Affordable Reddit Lead Generation Plans"
        description="Start free with 10 leads. Upgrade to Premium for unlimited 24/7 lead monitoring, AI-powered posts, and viral templates. 3-day free trial. Cancel anytime."
        keywords="pricing, plans, lead generation pricing, Reddit marketing cost, SaaS pricing, subscription plans, free trial, reddit lead gen cost, affordable marketing tools"
        url="https://zenith44.com/pricing"
        image="https://zenith44.com/og-image.png"
        structuredData={structuredData}
      />

      <Navigation />

      {/* Pricing Cards */}
      <div className="pt-12 pb-20 px-4 sm:px-6 lg:px-8 bg-white relative">
        {/* Background blend from how it works section */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-white pointer-events-none"></div>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12 pt-2"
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
                  {user && !loading ? "Manage Plan" : "Get Started"}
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
      </div>

      {/* FAQ Section */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>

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
                  Can I change my plan anytime?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    Yes! You can upgrade, downgrade, or cancel your subscription
                    at any time. Changes take effect immediately.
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
                  What happens after my free trial ends?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    After your 3-day free trial, you'll be charged the monthly
                    subscription fee.{" "}
                    <strong>Cancel anytime before the deadline </strong>
                    to avoid charges. We won't charge you if you cancel during
                    the trial period.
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
                  Do you offer refunds?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    We offer refunds for wrong purchases and service issues, but
                    only within 3 days of purchase.{" "}
                    <a
                      href="/legal/refund-policy"
                      className="text-blue-600 hover:underline"
                    >
                      Learn more about our refund policy
                    </a>
                    .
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
                  Is there a setup fee?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    No setup fees! All plans include instant access to our
                    platform. You can start receiving leads immediately after
                    signing up.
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
                  How quickly can I start seeing results?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    You'll see <strong>instant value</strong> during the
                    onboarding process where we provide you with{" "}
                    <strong>2-5 qualified leads immediately</strong>. Most users
                    start finding additional qualified leads within the first 2
                    hours of using Zenith44, with results improving significantly
                    after the first week as you leverage all our tools
                    effectively.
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
                  Will I get banned from Reddit?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    No, you won't get banned. Zenith44 operates within Reddit's
                    guidelines and uses only publicly available data. We don't
                    automate posting, messaging, or any actions that could
                    violate terms of service. Our tools are designed for
                    research and lead discovery, not automation of social media
                    actions.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true, margin: "-100px" }}
              className="border-b border-gray-200 pb-3 mb-3"
            >
              <AccordionItem value="item-7">
                <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                  What types of businesses is this best for?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    Zenith44 works best for SaaS companies, startups, digital
                    products, and B2B services. If your target audience actively
                    discusses problems on Reddit that your product solves,
                    you'll find high-quality leads. This includes productivity
                    tools, marketing software, development tools, and niche
                    solutions.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="border-b border-gray-200 pb-3 mb-3"
            >
              <AccordionItem value="item-8">
                <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                  How does the karma builder work?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    Our karma builder generates relevant, helpful comments and
                    posts that you can use to build authentic Reddit presence.
                    It helps you establish credibility before engaging with
                    potential leads, so your marketing efforts feel natural and
                    trustworthy to the community.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              viewport={{ once: true, margin: "-100px" }}
              className="border-b border-gray-200 pb-3 mb-3"
            >
              <AccordionItem value="item-9">
                <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                  Can I cancel my subscription anytime?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    Yes! You can cancel your subscription at any time through
                    your account dashboard. Your access continues until the end
                    of your current billing period. No long-term contracts or
                    cancellation fees.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="border-b border-gray-200 pb-3 mb-3"
            >
              <AccordionItem value="item-10">
                <AccordionTrigger className="px-0 py-2 text-left text-lg font-medium text-gray-900 hover:no-underline">
                  Do you offer customer support?
                </AccordionTrigger>
                <AccordionContent className="px-0 pb-0">
                  <p className="text-base text-gray-600 leading-relaxed tracking-tight">
                    Yes! Premium subscribers get priority support via email. We
                    typically respond within 24 hours during business days. We
                    also provide comprehensive guides and documentation to help
                    you get the most out of the platform.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          </Accordion>
        </div>
      </div>

      {/* CTA Section - match homepage gradient/glow */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden mx-auto">
        <div className="absolute inset-0 bg-black"></div>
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
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
              backgroundSize: "200px 200px",
            }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tighter">
            Ready to Start Generating Leads?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of businesses already using Zenith44 to find their next
            customers on Reddit.
          </p>
          <div className="flex justify-center">
            <Button
              className="px-8 py-3 bg-white text-gray-900 hover:bg-gray-100 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              onClick={handlePrimaryCta}
            >
              {user && !loading ? "Manage Plan" : "Start Free Trial"}
            </Button>
          </div>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Related Resources</h2>
            <p className="text-lg text-gray-600">Learn more about Reddit lead generation</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">About Zenith44</h3>
              <p className="text-gray-600 mb-4">Learn about our mission to revolutionize B2B lead generation through AI-powered Reddit marketing.</p>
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
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Reddit Lead Generation Guide</h3>
              <p className="text-gray-600 mb-4">Complete playbook for finding and converting leads on Reddit without spam.</p>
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
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">B2B SaaS Reddit Guide</h3>
              <p className="text-gray-600 mb-4">Focused strategy for B2B teams: frameworks, positioning angles, and KPIs.</p>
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

      <Footer />
    </div>
  );
};

export default Pricing;
