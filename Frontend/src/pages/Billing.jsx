import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { CircleCheck } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useSubscription } from "../contexts/SubscriptionContext";
import apiService from "../services/api";
import { toast } from "sonner";

const Billing = () => {
  const { user } = useAuth();
  const { subscriptionStatus, refreshSubscriptionStatus } = useSubscription();

  useEffect(() => {
    checkPaymentReturn();
  }, []);

  const checkPaymentReturn = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const paymentStatus = urlParams.get('payment');
    
    if (paymentStatus === 'success') {
      toast.success("Payment completed! Verifying your subscription...");
      
      // Get stored payment ID and verify payment
      const paymentId = localStorage.getItem('payment_id');
      if (paymentId) {
        try {
          // First check payment status
          const statusResponse = await apiService.request(`/payments/payment-status/${paymentId}`, {
            method: "GET"
          });
          
          if (statusResponse.success && statusResponse.status === 'completed') {
            // Payment is confirmed successful, now verify and upgrade
            const verifyResponse = await apiService.request("/payments/verify-payment", {
              method: "POST",
              body: JSON.stringify({ payment_id: paymentId })
            });
            
            if (verifyResponse.success) {
              toast.success("Payment verified! Your subscription has been upgraded.");
              // Refresh the global subscription context
              refreshSubscriptionStatus();
            } else {
              toast.error("Payment verification failed. Please contact support.");
            }
          } else {
            toast.error("Payment was not successful. Please try again.");
          }
        } catch (error) {
          console.error("Error verifying payment:", error);
          toast.error("Payment verification failed. Please contact support.");
        }
      }
      
      // Refresh subscription status
      setTimeout(() => {
        refreshSubscriptionStatus();
      }, 2000);
      
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (paymentStatus === 'cancelled') {
      toast.error("Payment was cancelled. Please try again.");
      // Clean up
      localStorage.removeItem('payment_id');
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (paymentStatus === 'failed') {
      toast.error("Payment failed. Please try again with a different payment method.");
      // Clean up
      localStorage.removeItem('payment_id');
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  };


  const handleUpgrade = async () => {
    try {
      
      const response = await apiService.request("/payments/create-payment-link", {
        method: "POST"
      });
      
      if (response.success && response.payment_url) {
        // Store payment ID for verification
        if (response.payment_id) {
          localStorage.setItem('payment_id', response.payment_id);
          // Set timeout to clear payment ID after 30 minutes (payment timeout)
          setTimeout(() => {
            localStorage.removeItem('payment_id');
          }, 30 * 60 * 1000); // 30 minutes
        }
        // Redirect to DodoPayments checkout
        window.location.href = response.payment_url;
      } else {
        toast.error("Failed to create payment link");
      }
    } catch (error) {
      console.error("Error creating payment link:", error);
      toast.error("Failed to create payment link");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  if (subscriptionStatus.loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading subscription status...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing & Subscription</h1>
            <p className="text-gray-600 mb-4">
              Manage your subscription and billing information
            </p>
            {subscriptionStatus.is_paid && (
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                <CircleCheck className="w-4 h-4 mr-2" />
                Premium Active
              </div>
            )}
          </motion.div>


          {/* Premium Plan Card */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <div
              className="bg-gradient-to-r from-slate-800 via-slate-900 to-black rounded-2xl border border-slate-700/30 hover:border-slate-600/40 transition-all duration-300 relative p-8 shadow-xl hover:shadow-2xl flex flex-col max-w-md w-full"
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
                  className={`w-full transition-all duration-300 font-semibold ${
                    subscriptionStatus.is_paid
                      ? "bg-green-600 text-white hover:bg-green-700 border border-green-600 shadow-sm hover:shadow-md"
                      : "bg-white text-gray-900 hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md"
                  }`}
                  onClick={handleUpgrade}
                  disabled={subscriptionStatus.is_paid}
                >
                  {subscriptionStatus.is_paid 
                    ? "✓ Premium Active" 
                    : subscriptionStatus.loading 
                      ? "Creating Payment Link..." 
                      : "Upgrade to Premium"
                  }
                </Button>
              </div>

              <ul className="space-y-4 flex-grow relative" style={{ zIndex: 10 }}>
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
                    style={{ zIndex: 20 }}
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
                        <div className="absolute bottom-full right-0 mb-2 px-4 py-3 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-80 shadow-lg" style={{ zIndex: 999999 }}>
                          <div 
                            className="text-left leading-relaxed relative"
                            style={{ zIndex: 9999999, position: 'relative' }}
                            dangerouslySetInnerHTML={{ __html: feature.tooltip }}
                          />
                          <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" style={{ zIndex: 9999998 }}></div>
                        </div>
                      </div>
                    </span>
                  </li>
                ))}
              </ul>
              {subscriptionStatus.is_paid && (
                <div className="mt-6 text-xs text-gray-400">
                  ✓ Your premium subscription is active and up to date
                </div>
              )}
            </div>
          </motion.div>

          {/* Billing Information */}
          <motion.div variants={itemVariants} className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Billing Information</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-lg font-medium text-gray-900">{user?.email || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  {subscriptionStatus.is_paid ? "Next Billing Date" : "Plan Status"}
                </p>
                <p className="text-lg font-medium text-gray-900">
                  {subscriptionStatus.is_paid 
                    ? formatDate(subscriptionStatus.expiry_date) 
                    : "Free Plan"
                  }
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Billing;
