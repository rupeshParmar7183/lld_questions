# Rate Limiter Design

## Problem Statement
Design a rate limiter that restricts number of requests per user.

## Requirements

### Functional
- Limit requests per user (e.g., 10 req/min)
- Support multiple algorithms:
  - Fixed Window
  - Sliding Window
  - Leaky Bucket

### Non-Functional
- Low latency
- Scalable
- Memory efficient

## Clarifying Questions
- Is it per user or global?
- Distributed or single machine?
- What happens on limit breach?

## Expected APIs
- allowRequest(userId: string): boolean

## Constraints
- High QPS
- Multiple users

## Edge Cases
- Burst traffic
- Clock sync issues