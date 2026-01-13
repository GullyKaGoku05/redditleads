# Gunicorn configuration for production deployment
# This file configures how Gunicorn runs your Flask application

import multiprocessing

# Server socket
bind = "127.0.0.1:8081"  # Nginx will proxy to this
backlog = 2048

# Worker processes
workers = 2  # Match vCPUs for CPU-intensive tasks
worker_class = "sync"  # Use sync workers for APScheduler compatibility
worker_connections = 1000
timeout = 300  # Timeout for long lead generation requests (5 minutes)
keepalive = 5

# Restart workers after N requests to prevent memory leaks
max_requests = 1000
max_requests_jitter = 100  # Randomize restart to avoid all workers restarting at once

# Logging
accesslog = "/var/log/zenith44/gunicorn_access.log"
errorlog = "/var/log/zenith44/gunicorn_error.log"
loglevel = "info"
access_log_format = '%(h)s %(l)s %(u)s %(t)s "%(r)s" %(s)s %(b)s "%(f)s" "%(a)s" %(D)s'

# Process naming
proc_name = "zenith44_backend"

# Server mechanics
daemon = False  # Don't daemonize (systemd handles this)
pidfile = None
umask = 0
user = None
group = None
tmp_upload_dir = None

# SSL (handled by Nginx, not Gunicorn)
# keyfile = None
# certfile = None

