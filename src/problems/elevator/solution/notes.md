# 🚀 Elevator System LLD – Interview Notes

---

# 🧠 1. Core Idea

## 🎯 Goal
Design an elevator system that:
- Assigns optimal elevator
- Handles multiple requests
- Moves efficiently (no zig-zag)

---

## 🔑 SCAN Algorithm (Elevator Algorithm)

- Move in one direction
- Serve all requests in that direction
- Reverse when no requests left

✅ Efficient  
✅ Predictable  
✅ Industry standard  

---

# 🏗️ 2. Components

## 🚪 Elevator
- currentFloor
- direction
- upRequests (MinHeap)
- downRequests (MaxHeap)

---

## 🎮 ElevatorController
- List of elevators
- Assigns requests
- Manages queue

---

## 📩 Request
- floor
- direction (UP/DOWN)
- type (INTERNAL / EXTERNAL)
- priority (optional)

---

# ⚙️ 3. Step Function Logic

1. If no request → IDLE  
2. If moving UP → serve UP requests  
3. If moving DOWN → serve DOWN requests  
4. If no request in direction → reverse  

---

# 🧠 4. Best Elevator Selection

## 🥇 Priority 1: Coming Elevator
- Same direction
- Request is ahead

---

## 🥈 Priority 2: Idle Elevator
- Pick nearest idle

---

## 🥉 Priority 3: Turn-around Elevator
- Opposite direction
- Add penalty

---

# 🔄 5. Request Queue (Concurrency Handling)

## Why?
- Avoid race conditions
- Decouple request from assignment

---

## Flow

Request → Queue → Controller → Elevator

---

## Implementation Idea

- Add request to queue
- Process queue inside `step()`
- Retry if not assigned

---

# ⚡ 6. Optimization

## ❌ Avoid
- sort() → O(n log n)
- filter() → O(n)
- includes() → O(n)

---

## ✅ Use
- MinHeap (UP direction)
- MaxHeap (DOWN direction)

---

## Complexity

| Operation | Complexity |
|----------|-----------|
| Add request | O(log n) |
| Step | O(1) / O(log n) |
| Remove | O(log n) |

---

# 🧠 7. Heap vs BST

## Heap (Preferred)
- Peek → O(1)
- Insert → O(log n)
- Best for SCAN

---

## BST (TreeSet)
- Remove arbitrary → O(log n)
- More flexible

---

## 🎯 Final Decision

Heap + Lazy Deletion ✅

---

# 🔥 8. Lazy Deletion

## Problem
Heap removal = O(n)

---

## Solution

- Maintain cancelled set

### Cancel:
add to set

### During step:
remove invalid top elements

---

## Trade-offs
- Extra memory
- Amortized efficient

---

# 🔐 9. Concurrency Handling

## Approaches

| Approach | Use Case |
|----------|--------|
| Queue | Simple |
| Global lock | Basic |
| Per-elevator lock | Better |
| Event-driven | Production |

---

## Best Answer

Use request queue + controlled processing

---

# 🎯 10. Priority Handling

## Problem
Some requests are more important:
- Emergency
- VIP
- Normal

---

## ❌ Wrong Approach
Sort globally by priority → breaks SCAN

---

## ✅ Correct Approach

Priority within direction

---

## Data Structure

Separate heaps:

UP:
- high
- medium
- low

DOWN:
- high
- medium
- low

---

## Processing Logic

Serve:
high → medium → low (within same direction)

---

# 🚨 11. Starvation Problem

Low priority may never execute

---

## ✅ Solution: Aging

effectivePriority = basePriority + waitTime

---

# 🧠 12. Advanced Improvements

- Zoning (divide building)
- Load balancing
- Priority override (emergency)
- Event-driven architecture (Kafka, RabbitMQ)
- AI-based traffic prediction

---

# 🧪 13. Cross Questions & Answers

---

## ❓ Why SCAN?
Avoids zig-zag, efficient, predictable

---

## ❓ Why heap?
Fast peek O(1), insert/remove O(log n)

---

## ❓ Why not array?
Sorting repeatedly is expensive

---

## ❓ How to handle cancellation?
Lazy deletion with HashSet

---

## ❓ How to handle concurrency?
Request queue + controlled processing

---

## ❓ How to scale to 100 elevators?
Zoning + distributed controllers

---

## ❓ How to avoid all requests going to one elevator?
Load balancing / scoring system

---

## ❓ What if 1M requests?
Heap + batching + async processing

---

## ❓ What is bottleneck?
Assignment logic + request processing

---

## ❓ How to handle priority?
Multi-heap per direction + aging

---

# 🎯 Final Interview Summary

“I used SCAN-based scheduling with heap-based request management to ensure efficient movement.  
I introduced a request queue for concurrency handling and lazy deletion for efficient cancellations.  
I also extended the design to support priority handling with fairness using aging.”

---

# 🚀 Final Tip

Focus on:
- Trade-offs
- Real-world constraints
- Clear explanation

👉 That’s what interviewers care about most.