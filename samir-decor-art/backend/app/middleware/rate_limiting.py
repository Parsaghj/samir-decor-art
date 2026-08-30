from fastapi import HTTPException, status
from starlette.middleware.base import BaseHTTPMiddleware
import time
from collections import defaultdict
import ipaddress

# Simple in-memory rate limiter (for demonstration - in production, use Redis or similar)
class RateLimiter:
    def __init__(self, max_requests=5, window_seconds=60):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.requests = defaultdict(list)
    
    def is_allowed(self, key):
        now = time.time()
        # Remove old requests outside the window
        self.requests[key] = [req_time for req_time in self.requests[key] if now - req_time < self.window_seconds]
        
        # Check if we're under the limit
        if len(self.requests[key]) < self.max_requests:
            self.requests[key].append(now)
            return True
        return False

# Create a global rate limiter instance
rate_limiter = RateLimiter(max_requests=5, window_seconds=60)

class ServiceRequestRateLimitMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        # Only apply rate limiting to the service requests endpoint
        if request.url.path == "/api/service-requests" and request.method == "POST":
            # Use client IP for rate limiting
            client_ip = request.client.host if request.client else "unknown"
            
            # Check if this IP is allowed to make another request
            if not rate_limiter.is_allowed(client_ip):
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail="Too many requests. Please try again later."
                )
        
        response = await call_next(request)
        return response
