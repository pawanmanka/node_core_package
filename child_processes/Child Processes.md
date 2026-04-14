🔹 What are Child Processes in Node.js?
In Node.js, a child process is a separate process that you create from your main (parent) Node.js application.
Node.js is single-threaded, so heavy tasks can block the main event loop. Child processes help you offload work to another process, keeping your app fast and responsive.
👉 You can create them using the built-in child_process module.



🔹 Why do we need Child Processes?

Node.js handles I/O efficiently, but struggles with:

CPU-heavy tasks (image processing, encryption)
Long-running jobs
Running external programs (Python scripts, shell commands)

👉 Without child processes → your server can freeze or slow down.


🔹 Types of Child Processes
1. spawn() → for streaming large data
2. exec() → runs command, returns full output
3. execFile() → runs executable file directly
4. fork() → special for Node.js (creates another Node instance)