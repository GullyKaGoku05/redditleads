from flask import Flask, jsonify, g
from flask_smorest import Api
from flask_cors import CORS
from dotenv import load_dotenv
import os
import atexit
import logging

load_dotenv(override=True)

logger = logging.getLogger(__name__)


def create_app():
    app = Flask(__name__)

    # Basic Flask configuration
    app.config["API_TITLE"] = "API with Supabase Auth"
    app.config["API_VERSION"] = "v1"
    app.config["OPENAPI_VERSION"] = "3.0.3"
    app.config["OPENAPI_URL_PREFIX"] = "/"

    # Supabase configuration
    app.config['SUPABASE_URL'] = os.getenv('SUPABASE_URL')
    app.config['SUPABASE_JWT_SECRET'] = os.getenv('SUPABASE_JWT_SECRET')

    # CORS configuration for frontend
    # Get allowed origins from environment or use defaults
    allowed_origins = os.getenv('CORS_ORIGINS', 'http://localhost:5173').split(',')
    
    CORS(app,
         supports_credentials=True,
         resources={
             r"/*": {
                 "origins": allowed_origins,
                 "methods": ["GET", "POST", "OPTIONS", "PATCH", "DELETE", "PUT"],
                 "allow_headers": ["Content-Type", "Authorization"]
             }
         })
    
    # Initialize rate limiter
    from src.utils.rate_limiter import limiter
    limiter.init_app(app)

    api = Api(app)

    # Import the centralized auth decorator
    from src.utils.auth import verify_supabase_token

    # Example protected route
    @app.route('/protected')
    @verify_supabase_token
    def protected_route():
        return jsonify({
            'message': 'This is a protected route',
            'user': g.current_user
        })

    # Example public route
    @app.route('/health')
    def health_check():
        return jsonify({'status': 'healthy'})

    # Register your blueprints here
    from src.routes.product import blp as product_blp
    from src.routes.reddit import blp as reddit_blp
    from src.routes.leads import blp as leads_blp
    from src.routes.onboarding import blp as onboarding_blp
    from src.routes.subscription import blp as subscription_blp
    from src.routes.payments import payments_blp
    api.register_blueprint(product_blp)
    api.register_blueprint(reddit_blp)
    api.register_blueprint(leads_blp)
    api.register_blueprint(onboarding_blp)
    api.register_blueprint(subscription_blp)
    app.register_blueprint(payments_blp)

    # Initialize APScheduler for recurring premium lead generation
    from src.utils.scheduler import init_scheduler
    scheduler = init_scheduler(app)
    scheduler.start()
    logger.info("✅ APScheduler started successfully")
    
    # Register graceful shutdown for scheduler
    def shutdown_scheduler():
        if scheduler and scheduler.running:
            scheduler.shutdown()
            logger.info("🛑 APScheduler shut down gracefully")
    
    atexit.register(shutdown_scheduler)

    return app

if __name__ == '__main__':
    app = create_app()
    # Use environment variable for debug mode (default: False for production)
    debug_mode = os.getenv('FLASK_DEBUG', 'False') == 'True'
    app.run(port=8081, debug=debug_mode, host='0.0.0.0')
