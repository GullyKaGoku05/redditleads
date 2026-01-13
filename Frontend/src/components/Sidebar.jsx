import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useSubscription } from "../contexts/SubscriptionContext";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Package,
  Users,
  Flame,
  Sparkles,
  Settings,
  FileText,
  LayoutDashboard,
  Menu,
  X,
  CreditCard,
  Lock,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import { useLeadsContext } from "../contexts/LeadsContext";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { unseenNewLeadCount, totalLeadsCount } = useLeadsContext();
  const { isPremium } = useSubscription();
  const [isOpen, setIsOpen] = useState(false);
  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {}
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const handlePremiumClick = (e) => {
    e.preventDefault();
    // Could add a toast notification here
    console.log('Premium feature - upgrade required');
  };

  const handlePremiumLinkClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate('/billing');
  };

  // Helper function to get progress bar color based on leads count
  const getProgressBarColor = (count) => {
    if (isPremium) return 'bg-green-500';
    if (count <= 3) return 'bg-blue-500';
    if (count <= 7) return 'bg-violet-500';
    return 'bg-red-500';
  };

  // Calculate progress percentage (max 10 leads for free users, infinite for premium)
  const FREE_PLAN_LIMIT = 10;
  const progressPercentage = isPremium ? 100 : Math.min((totalLeadsCount / FREE_PLAN_LIMIT) * 100, 100);
  
  // Check if limit is reached (only for free users)
  const isLimitReached = !isPremium && totalLeadsCount >= FREE_PLAN_LIMIT;
  
  // Calculate extra leads (bonus leads beyond the free plan limit)
  const extraLeadsCount = !isPremium && totalLeadsCount > FREE_PLAN_LIMIT ? totalLeadsCount - FREE_PLAN_LIMIT : 0;

  const PremiumGatedLink = ({ to, children, className, style, isActive, icon: Icon, text, isPremiumFeature = false }) => {
    if (isPremiumFeature && !isPremium) {
      return (
        <div className="relative group">
          <div
            className={`${className} cursor-not-allowed opacity-50`}
            style={style}
            onClick={handlePremiumClick}
          >
            <Icon className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-sm font-medium">{text}</span>
            <Lock className="w-4 h-4 ml-auto" />
          </div>
          {/* Tooltip */}
          <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
            Upgrade to Premium to unlock this feature!
            <div className="absolute right-full top-1/2 -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-900"></div>
          </div>
        </div>
      );
    }

    return (
      <Link
        to={to}
        onClick={handleLinkClick}
        className={className}
        style={style}
      >
        {children}
      </Link>
    );
  };

  const NavigationLinks = () => (
    <div className="space-y-1">
      {/* Main Navigation Items */}
      <div>
        <Link
          to="/dashboard"
          onClick={handleLinkClick}
          className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
            isActive("/dashboard")
              ? "bg-orange-50 text-orange-700 border border-orange-200"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
          style={{
            borderColor: isActive("/dashboard") ? "#FFE4CC" : "transparent",
            borderWidth: "1px",
            transition: "border-color 0.2s ease",
          }}
        >
          <LayoutDashboard className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-medium">Dashboard</span>
        </Link>
      </div>

      <div>
        <Link
          to="/products"
          onClick={handleLinkClick}
          className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
            isActive("/products")
              ? "bg-orange-50 text-orange-700 border border-orange-200"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
          style={{
            borderColor: isActive("/products") ? "#FFE4CC" : "transparent",
            borderWidth: "1px",
            transition: "border-color 0.2s ease",
          }}
        >
          <Package className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-medium">Products</span>
        </Link>
      </div>

      <div>
        <div className="relative">
          <Link
            to="/leads"
            onClick={handleLinkClick}
            className={`relative flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
              isActive("/leads")
                ? "bg-orange-50 text-orange-700 border border-orange-200"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
            style={{
              borderColor: isActive("/leads") ? "#FFE4CC" : "transparent",
              borderWidth: "1px",
              transition: "border-color 0.2s ease",
            }}
          >
            <Users className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-sm font-medium">Leads</span>
            {unseenNewLeadCount > 0 && (
              <motion.span
                className="absolute right-4 top-1/2 -translate-y-1/2"
                aria-label="New leads available"
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="w-5 h-5 bg-green-100 border border-green-300 rounded-full shadow-sm flex items-center justify-center">
                  <span className="text-[10px] leading-none font-medium text-green-800">
                    {unseenNewLeadCount > 99 ? "99+" : unseenNewLeadCount}
                  </span>
                </span>
              </motion.span>
            )}
          </Link>
          
          {/* Progress Bar */}
          <div className="px-3 pb-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-500">
                {isPremium ? '∞' : `${totalLeadsCount}/10`}
              </span>
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-400">
                  {isPremium ? 'Premium' : 'Free Plan'}
                </span>
                {(isLimitReached || isPremium) && (
                  <div className="relative inline-block">
                    <div className="group cursor-help">
                      <div className={`w-3 h-3 ${isPremium ? 'bg-green-500' : 'bg-red-500'} rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200`}>
                        <span className="text-[8px] text-white font-bold">i</span>
                      </div>
                      {/* Tooltip - Only appears when hovering the icon specifically */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity duration-200 pointer-events-auto w-56 shadow-lg z-[9999]">
                        <div className="text-left leading-relaxed">
                          {isPremium ? (
                            <>
                              Enjoy 24/7 Unlimited Leads!
                              <br />
                              We will notify you once the leads are found.
                            </>
                          ) : (
                            <>
                              {extraLeadsCount > 0 && (
                                <>
                                  <span className="text-green-400 font-semibold">🎉 Lucky you!</span> We found{' '}
                                  <span className="text-green-400 font-bold">{extraLeadsCount} extra lead{extraLeadsCount > 1 ? 's' : ''}</span> for you!
                                  <br />
                                  <br />
                                </>
                              )}
                              Your free plan limit exhausted! Upgrade to{' '}
                              <button
                                onClick={handlePremiumLinkClick}
                                className="text-blue-300 hover:text-blue-200 underline cursor-pointer"
                              >
                                premium
                              </button>{' '}
                              for unlimited 24/7 lead monitoring
                            </>
                          )}
                        </div>
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <motion.div
                className={`h-2 rounded-full ${getProgressBarColor(totalLeadsCount)}`}
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <Link
          to="/settings"
          onClick={handleLinkClick}
          className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
            isActive("/settings")
              ? "bg-orange-50 text-orange-700 border border-orange-200"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
          style={{
            borderColor: isActive("/settings") ? "#FFE4CC" : "transparent",
            borderWidth: "1px",
            transition: "border-color 0.2s ease",
          }}
        >
          <Settings className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-medium">Settings</span>
        </Link>
      </div>

      <div>
        <Link
          to="/billing"
          onClick={handleLinkClick}
          className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
            isActive("/billing")
              ? "bg-orange-50 text-orange-700 border border-orange-200"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
          style={{
            borderColor: isActive("/billing") ? "#FFE4CC" : "transparent",
            borderWidth: "1px",
            transition: "border-color 0.2s ease",
          }}
        >
          <CreditCard className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-medium">Billing</span>
        </Link>
      </div>

      {/* Spacing */}
      <div className="pt-4"></div>

      {/* Secondary Navigation Items */}
      <div>
        <PremiumGatedLink
          to="/posts"
          isPremiumFeature={true}
          className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
            isActive("/posts")
              ? "bg-orange-50 text-orange-700 border border-orange-200"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
          style={{
            borderColor: isActive("/posts") ? "#FFE4CC" : "transparent",
            borderWidth: "1px",
            transition: "border-color 0.2s ease",
          }}
          icon={FileText}
          text="Posts"
        >
          <FileText className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-medium">Posts</span>
        </PremiumGatedLink>
      </div>

      <div>
        <PremiumGatedLink
          to="/viral-templates"
          isPremiumFeature={true}
          className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
            isActive("/viral-templates")
              ? "bg-orange-50 text-orange-700 border border-orange-200"
              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          }`}
          style={{
            borderColor: isActive("/viral-templates")
              ? "#FFE4CC"
              : "transparent",
            borderWidth: "1px",
            transition: "border-color 0.2s ease",
          }}
          icon={Flame}
          text="Viral Templates"
        >
          <Flame className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-medium">Viral Templates</span>
        </PremiumGatedLink>
      </div>

      <div>
        <PremiumGatedLink
          to="/karma"
          isPremiumFeature={true}
          className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
            isActive("/karma")
              ? "bg-orange-50 text-orange-700 border border-orange-200"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
          style={{
            borderColor: isActive("/karma") ? "#FFE4CC" : "transparent",
            borderWidth: "1px",
            transition: "border-color 0.2s ease",
          }}
          icon={Sparkles}
          text="Karma Builder"
        >
          <Sparkles className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-medium">Karma Builder</span>
        </PremiumGatedLink>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Hamburger Menu - Only visible on small screens */}
      <div className="lg:hidden fixed right-0  z-50">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <button className="py-4 px-4 hover:bg-gray-50 transition-all duration-200 rounded-md">
              <Menu className="w-7 h-7 text-black" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-64 p-0" hideCloseButton>
            <div className="h-full flex flex-col">
              {/* App Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <img src="/logo.png" alt="Logo" className="h-16 w-16" />
                  <h1 className="text-xl font-semibold text-gray-900">Zenith44</h1>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex-1 p-4">
                <NavigationLinks />
              </div>

              {/* User Section */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 font-medium text-sm">
                      {user?.email?.charAt(0).toUpperCase() || "U"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {user?.email || "User"}
                    </p>
                    <p className="text-xs text-gray-500">Signed in</p>
                  </div>
                </div>

                <button
                  onClick={async () => {
                    await handleSignOut();
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center space-x-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200"
                >
                  <div className="w-5 h-5">
                    <svg
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                  </div>
                  <span className="text-sm font-medium">Sign out</span>
                </button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar - Only visible on large screens */}
      <motion.div
        initial={{ x: -256, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="hidden lg:block w-64 bg-white border-r border-gray-200 h-screen"
        style={{ borderColor: "#e5e7eb" }}
      >
        <div className="h-full flex flex-col">
          {/* App Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-6 border-b border-gray-200"
            style={{ borderBottomColor: "#e5e7eb" }}
          >
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="Logo" className="h-16 w-16" />
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl mt-0.5 font-semibold text-gray-900"
              >
                Zenith44
              </motion.h1>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex-1 p-4"
          >
            <div className="space-y-1">
              {/* Main Navigation Items */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                <Link
                  to="/dashboard"
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
                    isActive("/dashboard")
                      ? "bg-orange-50 text-orange-700 border border-orange-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={{
                    borderColor: isActive("/dashboard")
                      ? "#FFE4CC"
                      : "transparent",
                    borderWidth: "1px",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <LayoutDashboard className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Dashboard</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                <Link
                  to="/products"
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
                    isActive("/products")
                      ? "bg-orange-50 text-orange-700 border border-orange-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={{
                    borderColor: isActive("/products")
                      ? "#FFE4CC"
                      : "transparent",
                    borderWidth: "1px",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <Package className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Products</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.6 }}
              >
                <div className="relative">
                  <Link
                    to="/leads"
                    className={`relative flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
                      isActive("/leads")
                        ? "bg-orange-50 text-orange-700 border border-orange-200"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                    style={{
                      borderColor: isActive("/leads") ? "#FFE4CC" : "transparent",
                      borderWidth: "1px",
                      transition: "border-color 0.2s ease",
                    }}
                  >
                    <Users className="w-5 h-5" strokeWidth={1.5} />
                    <span className="text-sm font-medium">Leads</span>
                    {unseenNewLeadCount > 0 && (
                      <motion.span
                        className="absolute right-4 top-1/2 -translate-y-1/2"
                        aria-label="New leads available"
                        initial={{ scale: 1 }}
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <span className="w-5 h-5 bg-green-100 border border-green-300 rounded-full shadow-sm flex items-center justify-center">
                          <span className="text-[10px] leading-none font-medium text-green-800">
                            {unseenNewLeadCount > 99 ? "99+" : unseenNewLeadCount}
                          </span>
                        </span>
                      </motion.span>
                    )}
                  </Link>
                  
                  {/* Progress Bar */}
                  <div className="px-3 pb-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">
                        {isPremium ? '∞' : `${totalLeadsCount}/10`}
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-400">
                          {isPremium ? 'Premium' : 'Free Plan'}
                        </span>
                        {(isLimitReached || isPremium) && (
                          <div className="relative inline-block">
                            <div className="group cursor-help">
                              <div className={`w-3 h-3 ${isPremium ? 'bg-green-500' : 'bg-red-500'} rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200`}>
                                <span className="text-[8px] text-white font-bold">i</span>
                              </div>
                              {/* Tooltip - Only appears when hovering the icon specifically */}
                              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity duration-200 pointer-events-auto w-56 shadow-lg z-[9999]">
                                <div className="text-left leading-relaxed">
                                  {isPremium ? (
                                    <>
                                      Enjoy 24/7 Unlimited Leads!
                                      <br />
                                      We will notify you once the leads are found.
                                    </>
                                  ) : (
                                    <>
                                      {extraLeadsCount > 0 && (
                                        <>
                                          <span className="text-green-400 font-semibold">🎉 Lucky you!</span> We found{' '}
                                          <span className="text-green-400 font-bold">{extraLeadsCount} extra lead{extraLeadsCount > 1 ? 's' : ''}</span> for you!
                                          <br />
                                          <br />
                                        </>
                                      )}
                                      Your free plan limit exhausted! Upgrade to{' '}
                                      <button
                                        onClick={handlePremiumLinkClick}
                                        className="text-blue-300 hover:text-blue-200 underline cursor-pointer"
                                      >
                                        premium
                                      </button>{' '}
                                      for unlimited 24/7 lead monitoring
                                    </>
                                  )}
                                </div>
                                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-2 rounded-full ${getProgressBarColor(totalLeadsCount)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercentage}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.7 }}
              >
                <Link
                  to="/settings"
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
                    isActive("/settings")
                      ? "bg-orange-50 text-orange-700 border border-orange-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={{
                    borderColor: isActive("/settings")
                      ? "#FFE4CC"
                      : "transparent",
                    borderWidth: "1px",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <Settings className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Settings</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.75 }}
              >
                <Link
                  to="/billing"
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
                    isActive("/billing")
                      ? "bg-orange-50 text-orange-700 border border-orange-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={{
                    borderColor: isActive("/billing")
                      ? "#FFE4CC"
                      : "transparent",
                    borderWidth: "1px",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <CreditCard className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Billing</span>
                </Link>
              </motion.div>

              {/* Spacing */}
              <div className="pt-4"></div>

              {/* Secondary Navigation Items */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.8 }}
              >
                <PremiumGatedLink
                  to="/posts"
                  isPremiumFeature={true}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
                    isActive("/posts")
                      ? "bg-orange-50 text-orange-700 border border-orange-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={{
                    borderColor: isActive("/posts") ? "#FFE4CC" : "transparent",
                    borderWidth: "1px",
                    transition: "border-color 0.2s ease",
                  }}
                  icon={FileText}
                  text="Posts"
                >
                  <FileText className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Posts</span>
                </PremiumGatedLink>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.9 }}
              >
                <PremiumGatedLink
                  to="/viral-templates"
                  isPremiumFeature={true}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
                    isActive("/viral-templates")
                      ? "bg-orange-50 text-orange-700 border border-orange-200"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={{
                    borderColor: isActive("/viral-templates")
                      ? "#FFE4CC"
                      : "transparent",
                    borderWidth: "1px",
                    transition: "border-color 0.2s ease",
                  }}
                  icon={Flame}
                  text="Viral Templates"
                >
                  <Flame className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Viral Templates</span>
                </PremiumGatedLink>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 1.0 }}
              >
                <PremiumGatedLink
                  to="/karma"
                  isPremiumFeature={true}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-all duration-200 ${
                    isActive("/karma")
                      ? "bg-orange-50 text-orange-700 border border-orange-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={{
                    borderColor: isActive("/karma") ? "#FFE4CC" : "transparent",
                    borderWidth: "1px",
                    transition: "border-color 0.2s ease",
                  }}
                  icon={Sparkles}
                  text="Karma Builder"
                >
                  <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Karma Builder</span>
                </PremiumGatedLink>
              </motion.div>
            </div>
          </motion.div>

          {/* User Section */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="p-4 border-t border-gray-200"
            style={{ borderTopColor: "#e5e7eb" }}
          >
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="flex items-center space-x-3 mb-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center"
              >
                <span className="text-orange-600 font-medium text-sm">
                  {user?.email?.charAt(0).toUpperCase() || "U"}
                </span>
              </motion.div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.email || "User"}
                </p>
                <p className="text-xs text-gray-500">Signed in</p>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleSignOut}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200"
            >
              <div className="w-5 h-5">
                <svg
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium">Sign out</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}

export default Sidebar;
