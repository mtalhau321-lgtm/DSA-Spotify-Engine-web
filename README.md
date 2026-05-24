# DSA-Spotify-Engine-web
A Spotify-inspired playlist and recommendation engine built using Data Structures (Linked List, Queue, Stack, Trees, AVL) with a web-based UI simulation.
# DSA Spotify Playlist Engine (C++ → Web)

A Data Structures & Algorithms (DSA) based **Spotify-style playlist engine** implemented in two versions:

1. **Web Application (HTML/CSS/JavaScript)** — interactive UI (Spotify dark theme + green accents)  
2. **Original C++ Console Application** — the reference implementation for DSA lab

This project demonstrates how classic DSA concepts can be used to build a playlist system (next/previous navigation, upcoming requests, history, sorted index, recommendations, and genre traversal).

---

## Live Demo (GitHub Pages)
After enabling GitHub Pages in repository settings, your website will be available at:

- `https://<your-username>.github.io/<your-repo>/`

---

## Features (DSA Mapping)

### 1) Playlist (Doubly Linked List)
**Purpose:** Next/Previous navigation like Spotify.  
**How it works:**
- Each node stores a song
- `current` pointer tracks “Now Playing”
- `next`/`prev` move in **O(1)** time

### 2) Upcoming Songs (Queue — FIFO)
**Purpose:** Song request / upcoming list.  
**How it works:**
- `enqueue(song)` adds to end
- `dequeue()` plays the earliest requested song first

### 3) Recently Played (Stack — LIFO)
**Purpose:** History of played songs.  
**How it works:**
- Every time a song starts playing, it is pushed into the stack
- History display shows newest first

### 4) Sorted Song Index (AVL Tree)
**Purpose:** Keep songs sorted A–Z + fast search by song name.  
**How it works:**
- AVL self-balancing rotations keep tree height small
- In-order traversal displays songs in sorted order
- Search is efficient (balanced tree)

### 5) Recommendations (Max Heap)
**Purpose:** Recommend top-rated song(s).  
**How it works:**
- Max Heap keeps highest rating at the root
- `peek()` returns top recommendation

### 6) Genre Connections (Graph: BFS / DFS)
**Purpose:** Show genre relationships and traversal.  
**How it works:**
- Graph stored using adjacency matrix
- BFS and DFS traversals from a selected genre

---

## Project Structure

```
.
├── index.html
├── style.css
├── script.js
└── cpp
    └── spotify_engine.cpp
```

- The **web app** is in the root so GitHub Pages can deploy it easily.
- The **C++ source** is inside `cpp/` as the original console version.

---

## How to Run (Web)
1. Download / clone this repository
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox)

No server required (static site).

---

## How to Run (C++)
Compile and run the original console program:

```bash
g++ cpp/spotify_engine.cpp -o spotify_engine
./spotify_engine
```

( can compile using CodeBlocks / Visual Studio / Dev-C++.)

---

## Sample Songs Included
The web version includes popular South Asian artists (example):
- Atif Aslam
- Arijit Singh
- Rahat Fateh Ali Khan
- Ali Sethi & Shae Gill

You can also add your own songs using the **Add Song** form.

---

## Limitations
- This is a **simulation** (no real audio playback).
- The UI behaves like a player: Play / Pause / Next / Previous, Queue, and History.
- AVL Tree search uses **exact song name match** (case-insensitive).

---

## DSA
DSA Lab Project — Spotify Playlist Engine  
(Submitter: Muhammad Talha Ubaid / BSSE-3B)
