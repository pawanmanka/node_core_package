🚀 What is Clustering in Node.js?

Node.js is single-threaded by default, meaning:

It runs on one CPU core
Cannot fully utilize multi-core systems

👉 The cluster module allows you to:

Create multiple worker processes
Each worker runs your app on a different CPU core
All workers share the same port

🧠 How Cluster Works
One Master (Primary) process
Multiple Worker processes
Master distributes incoming requests to workers
```
Client Request → Master → Worker (1/2/3/4...)
```

⚙️ Load Balancing Strategy

Node.js cluster uses:

- Round-robin (default) on most platforms
- Master distributes requests evenly