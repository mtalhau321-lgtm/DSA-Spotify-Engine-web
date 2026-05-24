// ------------------------------------------------------------
// Utilities
// ------------------------------------------------------------
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// ------------------------------------------------------------
// Doubly Linked List (Playlist)
// ------------------------------------------------------------
class DLLNode {
  constructor(song) {
    this.song = song;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null;
    this.size = 0;
  }

  add(song) {
    const n = new DLLNode(song);
    if (!this.head) {
      this.head = this.tail = this.current = n;
    } else {
      this.tail.next = n;
      n.prev = this.tail;
      this.tail = n;
    }
    this.size++;
    return n;
  }

  getCurrent() {
    return this.current ? this.current.song : null;
  }

  setCurrentById(id) {
    let t = this.head;
    while (t) {
      if (t.song.id === id) { this.current = t; return t.song; }
      t = t.next;
    }
    return null;
  }

  next() {
    if (!this.current || !this.current.next) return null;
    this.current = this.current.next;
    return this.current.song;
  }

  prev() {
    if (!this.current || !this.current.prev) return null;
    this.current = this.current.prev;
    return this.current.song;
  }

  toArray() {
    const out = [];
    let t = this.head;
    while (t) { out.push(t.song); t = t.next; }
    return out;
  }
}

// ------------------------------------------------------------
// Stack (Recently Played) - LIFO
// ------------------------------------------------------------
class Stack {
  constructor(limit = 60) {
    this.arr = [];
    this.limit = limit;
  }
  push(song) {
    if (!song) return;
    this.arr.push(song);
    if (this.arr.length > this.limit) this.arr.shift();
  }
  clear() { this.arr = []; }
  newestFirst() { return [...this.arr].reverse(); }
}

// ------------------------------------------------------------
// Queue (Upcoming / Requests) - FIFO
// ------------------------------------------------------------
class Queue {
  constructor() { this.arr = []; }
  enqueue(song) { if (song) this.arr.push(song); }
  dequeue() { return this.arr.length ? this.arr.shift() : null; }
  clear() { this.arr = []; }
  toArray() { return [...this.arr]; }
}

// ------------------------------------------------------------
// AVL Tree (A–Z + binary search by name)
// Key: song.name (case-insensitive compare)
// ------------------------------------------------------------
class AVLNode {
  constructor(song) {
    this.song = song;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class AVLTree {
  constructor() { this.root = null; }

  _h(n) { return n ? n.height : 0; }
  _mx(a, b) { return a > b ? a : b; }
  _bal(n) { return n ? this._h(n.left) - this._h(n.right) : 0; }

  _key(song) { return song.name.toLowerCase(); }

  _rotR(y) {
    const x = y.left;
    const T = x.right;

    x.right = y;
    y.left = T;

    y.height = 1 + this._mx(this._h(y.left), this._h(y.right));
    x.height = 1 + this._mx(this._h(x.left), this._h(x.right));
    return x;
  }

  _rotL(x) {
    const y = x.right;
    const T = y.left;

    y.left = x;
    x.right = T;

    x.height = 1 + this._mx(this._h(x.left), this._h(x.right));
    y.height = 1 + this._mx(this._h(y.left), this._h(y.right));
    return y;
  }

  insert(song) {
    this.root = this._insertRec(this.root, song);
  }

  _insertRec(node, song) {
    if (!node) return new AVLNode(song);

    const k = this._key(song);
    const nk = this._key(node.song);

    if (k < nk) node.left = this._insertRec(node.left, song);
    else if (k > nk) node.right = this._insertRec(node.right, song);
    else {
      // Same name => keep first (like your C++). Could also tie-break by artist if desired.
      return node;
    }

    node.height = 1 + this._mx(this._h(node.left), this._h(node.right));
    const b = this._bal(node);

    // 4 AVL cases
    if (b > 1 && k < this._key(node.left.song)) return this._rotR(node);          // LL
    if (b < -1 && k > this._key(node.right.song)) return this._rotL(node);        // RR
    if (b > 1 && k > this._key(node.left.song)) {                                 // LR
      node.left = this._rotL(node.left);
      return this._rotR(node);
    }
    if (b < -1 && k < this._key(node.right.song)) {                               // RL
      node.right = this._rotR(node.right);
      return this._rotL(node);
    }

    return node;
  }

  searchByNameExact(name) {
    const key = name.trim().toLowerCase();
    return this._searchRec(this.root, key);
  }

  _searchRec(node, key) {
    if (!node) return null;
    const nk = this._key(node.song);
    if (key === nk) return node.song;
    if (key < nk) return this._searchRec(node.left, key);
    return this._searchRec(node.right, key);
  }

  inOrder() {
    const out = [];
    this._inOrderRec(this.root, out);
    return out;
  }

  _inOrderRec(node, out) {
    if (!node) return;
    this._inOrderRec(node.left, out);
    out.push(node.song);
    this._inOrderRec(node.right, out);
  }
}

// ------------------------------------------------------------
// Max Heap (Top rated recommendation)
// ------------------------------------------------------------
class MaxHeap {
  constructor() {
    this.arr = [];
  }

  _parent(i) { return Math.floor((i - 1) / 2); }
  _left(i) { return 2 * i + 1; }
  _right(i) { return 2 * i + 2; }

  insert(song) {
    this.arr.push(song);
    this._heapifyUp(this.arr.length - 1);
  }

  _heapifyUp(i) {
    while (i > 0) {
      const p = this._parent(i);
      if (this.arr[i].rating <= this.arr[p].rating) break;
      [this.arr[i], this.arr[p]] = [this.arr[p], this.arr[i]];
      i = p;
    }
  }

  _heapifyDown(i) {
    while (true) {
      let lg = i;
      const l = this._left(i);
      const r = this._right(i);

      if (l < this.arr.length && this.arr[l].rating > this.arr[lg].rating) lg = l;
      if (r < this.arr.length && this.arr[r].rating > this.arr[lg].rating) lg = r;

      if (lg === i) break;
      [this.arr[i], this.arr[lg]] = [this.arr[lg], this.arr[i]];
      i = lg;
    }
  }

  peek() {
    return this.arr.length ? this.arr[0] : null;
  }

  // For display: get top N WITHOUT destroying heap
  topN(n = 5) {
    // Make a shallow copy heap for safe extraction
    const copy = new MaxHeap();
    copy.arr = this.arr.slice();

    const out = [];
    for (let i = 0; i < n; i++) {
      const s = copy._extractMax();
      if (!s) break;
      out.push(s);
    }
    return out;
  }

  _extractMax() {
    if (!this.arr.length) return null;
    const max = this.arr[0];
    const last = this.arr.pop();
    if (this.arr.length) {
      this.arr[0] = last;
      this._heapifyDown(0);
    }
    return max;
  }
}

// ------------------------------------------------------------
// Graph (Genres) adjacency matrix + BFS/DFS
// ------------------------------------------------------------
class GenreGraph {
  constructor(max = 10) {
    this.max = max;
    this.genres = [];
    this.adj = Array.from({ length: max }, () => Array(max).fill(false));
  }

  addGenre(g) {
    if (this.genres.length >= this.max) return;
    if (this.genres.includes(g)) return;
    this.genres.push(g);
  }

  _idx(g) {
    return this.genres.indexOf(g);
  }

  addConnection(g1, g2) {
    const i = this._idx(g1), j = this._idx(g2);
    if (i === -1 || j === -1) return;
    this.adj[i][j] = true;
    this.adj[j][i] = true;
  }

  edgesList() {
    const edges = [];
    for (let i = 0; i < this.genres.length; i++) {
      for (let j = i + 1; j < this.genres.length; j++) {
        if (this.adj[i][j]) edges.push([this.genres[i], this.genres[j]]);
      }
    }
    return edges;
  }

  bfs(startGenre) {
    const s = this._idx(startGenre);
    if (s === -1) return [];
    const visited = Array(this.genres.length).fill(false);
    const q = [];
    const order = [];

    visited[s] = true;
    q.push(s);

    while (q.length) {
      const v = q.shift();
      order.push(this.genres[v]);
      for (let i = 0; i < this.genres.length; i++) {
        if (this.adj[v][i] && !visited[i]) {
          visited[i] = true;
          q.push(i);
        }
      }
    }
    return order;
  }

  dfs(startGenre) {
    const s = this._idx(startGenre);
    if (s === -1) return [];
    const visited = Array(this.genres.length).fill(false);
    const order = [];

    const go = (v) => {
      visited[v] = true;
      order.push(this.genres[v]);
      for (let i = 0; i < this.genres.length; i++) {
        if (this.adj[v][i] && !visited[i]) go(i);
      }
    };

    go(s);
    return order;
  }
}

// ------------------------------------------------------------
// App State
// ------------------------------------------------------------
const playlist = new DoublyLinkedList();
const history = new Stack(60);
const queue = new Queue();

const avl = new AVLTree();
const heap = new MaxHeap();

const graph = new GenreGraph(10);

let library = [];
let nextId = 1;
let isPlaying = false;

// ------------------------------------------------------------
// DOM
// ------------------------------------------------------------
const libraryList = document.querySelector("#libraryList");
const queueList = document.querySelector("#queueList");
const historyList = document.querySelector("#historyList");
const avlList = document.querySelector("#avlList");

const heapTop = document.querySelector("#heapTop");
const heapTopMeta = document.querySelector("#heapTopMeta");
const heapList = document.querySelector("#heapList");

const npTitle = document.querySelector("#npTitle");
const npArtist = document.querySelector("#npArtist");
const npExtra = document.querySelector("#npExtra");

const playBtn = document.querySelector("#playBtn");
const nextBtn = document.querySelector("#nextBtn");
const prevBtn = document.querySelector("#prevBtn");
const playQueueBtn = document.querySelector("#playQueueBtn");

const addSongForm = document.querySelector("#addSongForm");
const searchInput = document.querySelector("#searchInput");

const randomToQueueBtn = document.querySelector("#randomToQueueBtn");
const clearQueueBtn = document.querySelector("#clearQueueBtn");
const clearHistoryBtn = document.querySelector("#clearHistoryBtn");

const navButtons = [...document.querySelectorAll(".nav-btn")];
const panels = {
  library: document.querySelector("#panel-library"),
  queue: document.querySelector("#panel-queue"),
  history: document.querySelector("#panel-history"),
  avl: document.querySelector("#panel-avl"),
  heap: document.querySelector("#panel-heap"),
  graph: document.querySelector("#panel-graph"),
};

const avlSearchInput = document.querySelector("#avlSearchInput");
const avlSearchBtn = document.querySelector("#avlSearchBtn");
const avlSearchResult = document.querySelector("#avlSearchResult");

const refreshHeapBtn = document.querySelector("#refreshHeapBtn");

const graphStart = document.querySelector("#graphStart");
const bfsBtn = document.querySelector("#bfsBtn");
const dfsBtn = document.querySelector("#dfsBtn");
const graphResult = document.querySelector("#graphResult");
const graphEdges = document.querySelector("#graphEdges");

// ------------------------------------------------------------
// UI logic
// ------------------------------------------------------------
function setTab(tab) {
  navButtons.forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  Object.entries(panels).forEach(([k, el]) => el.classList.toggle("hidden", k !== tab));
}

function setNowPlaying(song) {
  if (!song) {
    npTitle.textContent = "Nothing playing";
    npArtist.textContent = "—";
    npExtra.textContent = "Add songs to start";
    return;
  }
  npTitle.textContent = song.name;
  npArtist.textContent = song.artist;
  npExtra.textContent = `${song.genre} • ${formatTime(song.duration)} • Rating ${song.rating.toFixed(1)}`;
}

function playSong(song) {
  if (!song) return;
  isPlaying = true;
  history.push(song);
  renderAll();
}

function renderLibrary() {
  const query = (searchInput.value || "").trim().toLowerCase();
  const current = playlist.getCurrent();
  const songs = playlist.toArray();

  const filtered = songs.filter(s => {
    if (!query) return true;
    return s.name.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query);
  });

  libraryList.innerHTML = filtered.length ? "" : `<div class="item"><div class="small">No matches.</div></div>`;

  filtered.forEach((song, idx) => {
    const isCurrent = current && song.id === current.id;

    const row = document.createElement("div");
    row.className = `item ${isCurrent ? "current" : ""}`;
    row.innerHTML = `
      <div class="item-left">
        <div class="badge">${idx + 1}</div>
        <div class="meta">
          <div class="name">${song.name}</div>
          <div class="artist">${song.artist} • ${song.genre}</div>
        </div>
      </div>
      <div class="item-right">
        <div class="pill">${formatTime(song.duration)}</div>
        <div class="pill">★ ${song.rating.toFixed(1)}</div>
        <button class="action" data-action="queue" data-id="${song.id}">+ Queue</button>
        <button class="action" data-action="play" data-id="${song.id}">Play</button>
      </div>
    `;
    libraryList.appendChild(row);
  });
}

function renderQueue() {
  const q = queue.toArray();
  queueList.innerHTML = q.length ? "" : `<div class="item"><div class="small">Queue is empty.</div></div>`;
  q.forEach((song, idx) => {
    const row = document.createElement("div");
    row.className = "item";
    row.innerHTML = `
      <div class="item-left">
        <div class="badge">${idx + 1}</div>
        <div class="meta">
          <div class="name">${song.name}</div>
          <div class="artist">${song.artist} • ${song.genre}</div>
        </div>
      </div>
      <div class="item-right">
        <div class="pill">${formatTime(song.duration)}</div>
        <div class="pill">★ ${song.rating.toFixed(1)}</div>
      </div>
    `;
    queueList.appendChild(row);
  });
}

function renderHistory() {
  const h = history.newestFirst();
  historyList.innerHTML = h.length ? "" : `<div class="item"><div class="small">No history yet.</div></div>`;
  h.forEach((song, idx) => {
    const row = document.createElement("div");
    row.className = "item";
    row.innerHTML = `
      <div class="item-left">
        <div class="badge">${idx + 1}</div>
        <div class="meta">
          <div class="name">${song.name}</div>
          <div class="artist">${song.artist}</div>
        </div>
      </div>
      <div class="item-right">
        <div class="pill">${formatTime(song.duration)}</div>
      </div>
    `;
    historyList.appendChild(row);
  });
}

function renderAVL() {
  const sorted = avl.inOrder();
  avlList.innerHTML = sorted.length ? "" : `<div class="item"><div class="small">AVL is empty.</div></div>`;
  sorted.forEach((song, idx) => {
    const row = document.createElement("div");
    row.className = "item";
    row.innerHTML = `
      <div class="item-left">
        <div class="badge">${idx + 1}</div>
        <div class="meta">
          <div class="name">${song.name}</div>
          <div class="artist">${song.artist} • ${song.genre}</div>
        </div>
      </div>
      <div class="item-right">
        <div class="pill">${formatTime(song.duration)}</div>
        <div class="pill">★ ${song.rating.toFixed(1)}</div>
      </div>
    `;
    avlList.appendChild(row);
  });
}

function renderHeap() {
  const top = heap.peek();
  if (!top) {
    heapTop.textContent = "No songs.";
    heapTopMeta.textContent = "";
    heapList.innerHTML = "";
    return;
  }

  heapTop.textContent = `${top.name} — ${top.artist}`;
  heapTopMeta.textContent = `${top.genre} • ${formatTime(top.duration)} • ★ ${top.rating.toFixed(1)}`;

  const top5 = heap.topN(5);
  heapList.innerHTML = "";
  top5.forEach((song, idx) => {
    const row = document.createElement("div");
    row.className = "item";
    row.innerHTML = `
      <div class="item-left">
        <div class="badge">${idx + 1}</div>
        <div class="meta">
          <div class="name">${song.name}</div>
          <div class="artist">${song.artist} • ${song.genre}</div>
        </div>
      </div>
      <div class="item-right">
        <div class="pill">★ ${song.rating.toFixed(1)}</div>
        <button class="action" data-action="play" data-id="${song.id}">Play</button>
      </div>
    `;
    heapList.appendChild(row);
  });
}

function renderGraph() {
  // fill select once if empty
  if (!graphStart.options.length) {
    graph.genres.forEach(g => {
      const opt = document.createElement("option");
      opt.value = g;
      opt.textContent = g;
      graphStart.appendChild(opt);
    });
  }

  const edges = graph.edgesList();
  graphEdges.innerHTML = edges.length
    ? edges.map(([a,b]) => `• ${a} ↔ ${b}`).join("<br/>")
    : "No connections.";
}

function renderControls() {
  const curr = playlist.getCurrent();
  setNowPlaying(curr);

  prevBtn.disabled = !playlist.current || !playlist.current.prev;
  nextBtn.disabled = !playlist.current || !playlist.current.next;
  playQueueBtn.disabled = queue.toArray().length === 0;

  playBtn.textContent = isPlaying ? "Pause" : "Play";
}

function renderAll() {
  renderControls();
  renderLibrary();
  renderQueue();
  renderHistory();
  renderAVL();
  renderHeap();
  renderGraph();
}

// ------------------------------------------------------------
// Events
// ------------------------------------------------------------
navButtons.forEach(btn => btn.addEventListener("click", () => setTab(btn.dataset.tab)));

addSongForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.querySelector("#songName").value.trim();
  const artist = document.querySelector("#artistName").value.trim();
  const genre = document.querySelector("#genre").value.trim();
  const duration = Number(document.querySelector("#duration").value);
  const rating = Number(document.querySelector("#rating").value);

  const song = {
    id: nextId++,
    name,
    artist,
    genre,
    duration: Math.max(0, duration | 0),
    rating: Math.max(0, Math.min(5, rating)),
  };

  // Insert into DSA structures
  playlist.add(song);
  avl.insert(song);
  heap.insert(song);

  library.push(song);

  addSongForm.reset();
  document.querySelector("#duration").value = 210;
  document.querySelector("#rating").value = 4.5;

  renderAll();
});

searchInput.addEventListener("input", () => renderLibrary());

libraryList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  const song = library.find(s => s.id === id);
  if (!song) return;

  if (action === "queue") {
    queue.enqueue(song);
    setTab("queue");
    renderAll();
  } else if (action === "play") {
    playlist.setCurrentById(id);
    playSong(playlist.getCurrent());
  }
});

heapList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const song = library.find(s => s.id === id);
  if (!song) return;
  playlist.setCurrentById(id);
  playSong(playlist.getCurrent());
});

playBtn.addEventListener("click", () => {
  const curr = playlist.getCurrent();
  if (!curr) return;

  isPlaying = !isPlaying;
  if (isPlaying) history.push(curr);
  renderAll();
});

nextBtn.addEventListener("click", () => {
  const s = playlist.next();
  if (!s) return;
  playSong(s);
});

prevBtn.addEventListener("click", () => {
  const s = playlist.prev();
  if (!s) return;
  playSong(s);
});

playQueueBtn.addEventListener("click", () => {
  const s = queue.dequeue();
  if (!s) return;
  playlist.setCurrentById(s.id);
  playSong(playlist.getCurrent());
});

randomToQueueBtn.addEventListener("click", () => {
  const songs = playlist.toArray();
  if (!songs.length) return;
  const pick = songs[Math.floor(Math.random() * songs.length)];
  queue.enqueue(pick);
  setTab("queue");
  renderAll();
});

clearQueueBtn.addEventListener("click", () => {
  queue.clear();
  renderAll();
});

clearHistoryBtn.addEventListener("click", () => {
  history.clear();
  renderAll();
});

avlSearchBtn.addEventListener("click", () => {
  const name = (avlSearchInput.value || "").trim();
  if (!name) {
    avlSearchResult.textContent = "Enter a song name.";
    return;
  }
  const found = avl.searchByNameExact(name);
  if (found) {
    avlSearchResult.textContent = `Found: ${found.name} — ${found.artist} (★ ${found.rating.toFixed(1)})`;
  } else {
    avlSearchResult.textContent = "Song not found (exact match required).";
  }
});

refreshHeapBtn.addEventListener("click", () => renderHeap());

bfsBtn.addEventListener("click", () => {
  const start = graphStart.value;
  const order = graph.bfs(start);
  graphResult.textContent = order.length ? `BFS: ${order.join(" → ")}` : "Genre not found.";
});

dfsBtn.addEventListener("click", () => {
  const start = graphStart.value;
  const order = graph.dfs(start);
  graphResult.textContent = order.length ? `DFS: ${order.join(" → ")}` : "Genre not found.";
});

// ------------------------------------------------------------
// Init preload
// ------------------------------------------------------------
function addPreload(song) {
  const s = { id: nextId++, ...song };
  playlist.add(s);
  avl.insert(s);
  heap.insert(s);
  library.push(s);
}

function initGraph() {
  // Similar to your C++ setup
  ["Pop", "Hip-Hop", "R&B", "Electronic", "Indie", "Rock", "Romantic", "Sufi", "Sad"].forEach(g => graph.addGenre(g));

  graph.addConnection("Pop", "R&B");
  graph.addConnection("Pop", "Indie");
  graph.addConnection("Hip-Hop", "R&B");
  graph.addConnection("Electronic", "Pop");
  graph.addConnection("Indie", "Rock");
  graph.addConnection("Romantic", "Pop");
  graph.addConnection("Sad", "Romantic");
  graph.addConnection("Sufi", "R&B");
}

function init() {
  initGraph();

  const preload = [
    { name: "Tera Hone Laga Hoon", artist: "Atif Aslam", genre: "Romantic", duration: 290, rating: 4.7 },
    { name: "Dil Diyan Gallan", artist: "Atif Aslam", genre: "Romantic", duration: 276, rating: 4.8 },
    { name: "Tum Hi Ho", artist: "Arijit Singh", genre: "Romantic", duration: 262, rating: 4.9 },
    { name: "Channa Mereya", artist: "Arijit Singh", genre: "Sad", duration: 297, rating: 4.8 },
    { name: "Tajdar-e-Haram", artist: "Atif Aslam", genre: "Sufi", duration: 300, rating: 4.6 },
    { name: "Afreen Afreen", artist: "Rahat Fateh Ali Khan", genre: "Sufi", duration: 320, rating: 4.6 },
    { name: "Pasoori", artist: "Ali Sethi & Shae Gill", genre: "Pop", duration: 221, rating: 4.7 },
  ];

  preload.forEach(addPreload);

  // initial UI
  setNowPlaying(playlist.getCurrent());
  renderAll();
}

init();