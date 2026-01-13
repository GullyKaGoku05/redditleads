import { useSubscription } from '../contexts/SubscriptionContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Crown, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const PremiumRoute = ({ children }) => {
  const { isPremium, isLoading } = useSubscription();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isPremium) {
      // Optionally redirect to billing page
      // navigate('/billing');
    }
  }, [isPremium, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!isPremium) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full mx-4"
        >
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="mb-6">
              <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <Lock className="w-8 h-8 text-orange-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Premium Feature
              </h1>
              <p className="text-gray-600">
                This feature is only available to Premium subscribers. Upgrade your account to access all premium features.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <Crown className="w-4 h-4" />
                <span>Unlock unlimited access to all features</span>
              </div>
              
              <Button
                onClick={() => navigate('/billing')}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
              >
                Upgrade to Premium
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              
              <Button
                onClick={() => navigate('/dashboard')}
                variant="outline"
                className="w-full"
              >
                Back to Dashboard
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return children;
};

export default PremiumRoute;
