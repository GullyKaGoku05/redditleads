import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const GA_MEASUREMENT_ID = 'G-QV99JYBEQ0';

// Initialize Google Analytics
export const initGA = () => {
  // Load gtag.js script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, {
    page_path: window.location.pathname,
    send_page_view: true,
  });

  // Make gtag available globally
  window.gtag = gtag;
};

// Track page views
export const trackPageView = (url) => {
  if (window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

// Track custom events
export const trackEvent = (eventName, eventParams = {}) => {
  if (window.gtag) {
    window.gtag('event', eventName, eventParams);
  }
};

// Component to handle automatic page view tracking
const GoogleAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Initialize GA on mount
    if (!window.gtag) {
      initGA();
    }
  }, []);

  useEffect(() => {
    // Track page views on route change
    trackPageView(location.pathname + location.search);
  }, [location]);

  return null;
};

// Predefined event trackers for common actions
export const analytics = {
  // User Authentication
  signUpStarted: () => trackEvent('sign_up_started'),
  signUpCompleted: (method = 'email') => trackEvent('sign_up', { method }),
  signInCompleted: (method = 'email') => trackEvent('login', { method }),
  emailVerified: () => trackEvent('email_verified'),

  // Onboarding
  onboardingStarted: () => trackEvent('onboarding_started'),
  productAnalyzed: (productUrl) => trackEvent('product_analyzed', { product_url: productUrl }),
  productCreated: (productName) => trackEvent('product_created', { product_name: productName }),
  onboardingLeadsGenerated: (count) => trackEvent('onboarding_leads_generated', { lead_count: count }),
  onboardingCompleted: () => trackEvent('onboarding_completed'),

  // Dashboard & Features
  dashboardVisited: () => trackEvent('dashboard_visited'),
  leadsViewed: () => trackEvent('leads_viewed'),
  leadClicked: (leadId) => trackEvent('lead_clicked', { lead_id: leadId }),
  leadMarkedRead: (leadId) => trackEvent('lead_marked_read', { lead_id: leadId }),
  
  // Posts & Content
  postsViewed: () => trackEvent('posts_viewed'),
  postGenerated: () => trackEvent('post_generated'),
  viralTemplateViewed: (templateId) => trackEvent('viral_template_viewed', { template_id: templateId }),
  viralTemplateUsed: (templateId) => trackEvent('viral_template_used', { template_id: templateId }),
  karmaHelperUsed: () => trackEvent('karma_helper_used'),

  // Monetization
  pricingViewed: () => trackEvent('pricing_viewed'),
  upgradeClicked: (source) => trackEvent('upgrade_clicked', { source }),
  paymentInitiated: (plan) => trackEvent('begin_checkout', { value: plan === 'premium' ? 29 : 0, currency: 'USD', items: [{ item_name: plan }] }),
  paymentCompleted: (plan, amount) => trackEvent('purchase', { 
    transaction_id: Date.now().toString(),
    value: amount, 
    currency: 'USD',
    items: [{ item_name: plan, price: amount }]
  }),
  premiumActivated: () => trackEvent('premium_activated'),

  // Engagement
  settingsVisited: () => trackEvent('settings_visited'),
  productsViewed: () => trackEvent('products_viewed'),
  aboutViewed: () => trackEvent('about_viewed'),
  contactViewed: () => trackEvent('contact_viewed'),
  blogViewed: () => trackEvent('blog_viewed'),
  blogPostViewed: (postTitle) => trackEvent('blog_post_viewed', { post_title: postTitle }),

  // Errors & Issues
  errorOccurred: (errorType, errorMessage) => trackEvent('error_occurred', { 
    error_type: errorType,
    error_message: errorMessage 
  }),

  // Search & Discovery
  leadSearchPerformed: (query) => trackEvent('search', { search_term: query }),
};

export default GoogleAnalytics;

