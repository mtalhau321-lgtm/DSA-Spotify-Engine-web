#include<iostream>
#include<string>
using namespace std;

#define MAX_SONGS  100
#define MAX_GENRES 10

class Song{
public:
    string Song_name;
    string artist_name;
    string genre;
    int duration;
    float rating;
};

// JUST MAKING OF NODE [] , inside value;
class Node{
public:
    Song data;              //  holds the song i,e (name,artist,genre,duration)= data ( we called it data (ALL in ONE))
    Node* prev;             // link to previous song (backward navigation)
    Node* next;             // link to next song (forward navigation)
};

class DoublyLinkedList{

private:    
    Node* head;         // points to first node in the list 
    Node* tail;         // points to last node in the list
    Node* current;      // points to currently playing song
    int size;           // tracks number of songs in the playlist

public:
    DoublyLinkedList(){         //constructor we  Assigned everything to NULL And Zero
        head=tail=NULL;         // No songs yet, so head and tail are NULL
        current=NULL;           // nothing is playing, so current is NULL
        size=0;                 // playlist is empty, so zero songs
    }

    Song getCurrentSong(){
        Song e;                    // create empty song
        e.Song_name="";           // set name to empty string

        if(current == NULL) return e;   // if no song is currently playing, return empty song
        return current->data;           // otherwise, return the song data of the current node
    }

    void addSong(Song s){
        Node* newNode = new Node();      // create a new node for the song in memory
        newNode->data=s;                //put song in the node's data 
        newNode->prev=NULL;
        newNode->next=NULL;

        if(head == NULL){               // if list is empty, this is the first song
            head=newNode;               // head and tail both become new node
            tail=newNode;
            current=newNode;            // currents points to first song
        }
        else{                           // otherwise list has nodes already
            tail->next=newNode;         // link old tail to newNode (forward link)
            newNode->prev=tail;         // link newNode back to old tail (backward link)
            tail=newNode;               // updates tail to newNode (now pints to newNode)
            size++;                     // increases the playlist counter by 1 (just updates the size)
            cout<<"Added"<<s.Song_name<<endl;  
        }
    }

    bool playNext(){
        if(current==NULL  || current->next == NULL){
            cout<<" Already at last Song "<<endl;
            return false;
        }
        else{
            current=current->next;
            cout<<"Now Playing: "<<current->data.Song_name<<" - "<<current->data.artist_name<<endl;
            return true;
        }
    }

    bool playPrev(){
        if(current==NULL  || current->prev == NULL){
            cout<<" Already at first song "<<endl;
            return false;
        }
        else{
            current=current->prev;
            cout<<"Now Playing: "<<current->data.Song_name<<" - "<<current->data.artist_name<<endl;
            return true;
        }
    }

    void display(){
        if(head==NULL){
            cout<<"Playlist is Empty "<<endl;
            return;
        }
        else{
            Node* temp=head;
            int num = 1;
            cout<<"\n --- Playlist("<<size<<" songs) ---"<<endl;
            while(temp!=NULL)
            {
                if(temp == current) cout<<"   -->  ";        // just for cout to show current playing sogs by " -->"
                else                cout<<"        ";
                cout<<temp->data.Song_name<<" - ";
                cout<<temp->data.artist_name<<" - ";
                cout<<"["<<temp->data.duration/60<<":"<<temp->data.duration%60<<"]  |  ";            }
                cout<<temp->data.rating<<endl;
                temp=temp->next;            // updates temporary to next node (to print the remaining next nodes)
                num++;
            }


            
    }
};

// -- 2. STACK -- recently played history
class Stack
{
private:
    Song arr[MAX_SONGS];
    int  top;

public:
    Stack() { top = -1; }

    bool isEmpty() { return top == -1; }
    bool isFull()  { return top == MAX_SONGS - 1; }

    void push(Song s)
    {
        if(isFull()) return;
        top++;
        arr[top] = s;
    }

    void displayHistory()
    {
        if(isEmpty()) { cout<<"  No history yet."<<endl; return; }
        cout<<"\n  --- Recently Played ---"<<endl;
        for(int i = top; i >= 0; i--)
            cout<<"  "<<(top-i+1)<<". "<<arr[i].Song_name<<" - "<<arr[i].artist_name<<endl;
    }
};

// -- 3. QUEUE -- song request system (circular array)
class Queue
{
private:
    Song arr[MAX_SONGS];
    int  front, rear, count;

public:
    Queue() { front = 0; rear = -1; count = 0; }

    bool isEmpty() { return count == 0; }
    bool isFull()  { return count == MAX_SONGS; }

    void enqueue(Song s)
    {
        if(isFull()) { cout<<"  Queue full."<<endl; return; }
        rear = (rear + 1) % MAX_SONGS;
        arr[rear] = s; count++;
        cout<<"  '"<<s.Song_name<<"' added to queue."<<endl;
    }

    Song dequeue()
    {
        Song e; e.Song_name = "";
        if(isEmpty()) { cout<<"  Queue is empty."<<endl; return e; }
        Song s = arr[front];
        front = (front + 1) % MAX_SONGS;
        count--;
        return s;
    }
};

        // FIZZA MANSOOR


// -- 4. AVL TREE -- balanced song index, binary search + sorted display
struct AVLNode
{
    Song     data;
    AVLNode* left;
    AVLNode* right;
    int      height;
};

class AVLTree
{
private:
    AVLNode* root;

    int ht(AVLNode* n)  { return (n == NULL) ? 0 : n->height; }
    int mx(int a, int b){ return (a > b) ? a : b; }
    int bal(AVLNode* n) { return (n == NULL) ? 0 : ht(n->left) - ht(n->right); }

    AVLNode* rotR(AVLNode* y)
    {
        AVLNode* x = y->left; AVLNode* T = x->right;
        x->right = y; y->left = T;
        y->height = 1 + mx(ht(y->left), ht(y->right));
        x->height = 1 + mx(ht(x->left), ht(x->right));
        return x;
    }

    AVLNode* rotL(AVLNode* x)
    {
        AVLNode* y = x->right; AVLNode* T = y->left;
        y->left = x; x->right = T;
        x->height = 1 + mx(ht(x->left), ht(x->right));
        y->height = 1 + mx(ht(y->left), ht(y->right));
        return y;
    }

    AVLNode* insert(AVLNode* node, Song s)
    {
        if(node == NULL)
        {
            AVLNode* n = new AVLNode();
            n->data = s; n->left = NULL; n->right = NULL; n->height = 1;
            return n;
        }
        if(s.Song_name < node->data.Song_name)      node->left  = insert(node->left,  s);
        else if(s.Song_name > node->data.Song_name) node->right = insert(node->right, s);
        else return node;

        node->height = 1 + mx(ht(node->left), ht(node->right));
        int b = bal(node);

        if(b > 1  && s.Song_name < node->left->data.Song_name)  return rotR(node);
        if(b < -1 && s.Song_name > node->right->data.Song_name) return rotL(node);
        if(b > 1  && s.Song_name > node->left->data.Song_name)
        { node->left = rotL(node->left); return rotR(node); }
        if(b < -1 && s.Song_name < node->right->data.Song_name)
        { node->right = rotR(node->right); return rotL(node); }
        return node;
    }

    void inOrder(AVLNode* node, int &num)
    {
        if(node == NULL) return;
        inOrder(node->left, num);
        cout<<"  "<<num<<". "<<node->data.Song_name<<" - "<<node->data.artist_name
            <<" | "<<node->data.genre<<" | "<<node->data.rating<<endl;
        num++;
        inOrder(node->right, num);
    }

    AVLNode* search(AVLNode* node, string name)
    {
        if(node == NULL)            return NULL;
        if(node->data.Song_name == name) return node;
        if(name < node->data.Song_name)  return search(node->left,  name);
        return search(node->right, name);
    }

public:
    AVLTree() { root = NULL; }

    void insert(Song s) { root = insert(root, s); }

    void displaySorted()
    {
        if(root == NULL) { cout<<"  Library empty."<<endl; return; }
        cout<<"\n  --- Songs A-Z (AVL In-Order) ---"<<endl;
        int num = 1; inOrder(root, num);
    }

    void binarySearch(string name)
    {
        cout<<"\n  [Binary Search — AVL Tree]"<<endl;
        AVLNode* r = search(root, name);
        if(r != NULL)
        {
            cout<<"  Found: "<<r->data.Song_name<<" - "<<r->data.artist_name
                <<" | Rating: "<<r->data.rating<<endl;
        }
        else cout<<"  Song not found."<<endl;
    }
};

// -- 5. MAX HEAP -- top rated recommendation
class MaxHeap
{
private:
    Song arr[MAX_SONGS];
    int  size;

    void heapifyUp(int i)
    {
        int p = (i - 1) / 2;
        while(i > 0 && arr[i].rating > arr[p].rating)
        {
            Song t = arr[i]; arr[i] = arr[p]; arr[p] = t;
            i = p; p = (i - 1) / 2;
        }
    }

    void heapifyDown(int i)
    {
        int lg = i, l = 2*i+1, r = 2*i+2;
        if(l < size && arr[l].rating > arr[lg].rating) lg = l;
        if(r < size && arr[r].rating > arr[lg].rating) lg = r;
        if(lg != i)
        {
            Song t = arr[i]; arr[i] = arr[lg]; arr[lg] = t;
            heapifyDown(lg);
        }
    }

public:
    MaxHeap() { size = 0; }

    void insert(Song s)
    {
        if(size == MAX_SONGS) return;
        arr[size] = s; size++; heapifyUp(size - 1);
    }

    void getTopRated()
    {
        if(size == 0) { cout<<"  No songs."<<endl; return; }
        cout<<"\n  --- Top Recommendation ---"<<endl;
        cout<<"  "<<arr[0].Song_name<<" - "<<arr[0].artist_name<<" | Rating: "<<arr[0].rating<<endl;
    }
};
        // FIZZA END

        // Muqadas Start

// -- 6. GRAPH -- genre connections, BFS and DFS
class GenreGraph
{
private:
    string genres[MAX_GENRES];
    bool   adj[MAX_GENRES][MAX_GENRES];
    int    count;

    int getIdx(string g)
    {
        for(int i = 0; i < count; i++)
            if(genres[i] == g) return i;
        return -1;
    }

    void DFSHelper(int curr, bool visited[])
    {
        visited[curr] = true;
        cout<<"  -> "<<genres[curr]<<endl;
        for(int i = 0; i < count; i++)
            if(adj[curr][i] && !visited[i]) DFSHelper(i, visited);
    }

public:
    GenreGraph()
    {
        count = 0;
        for(int i = 0; i < MAX_GENRES; i++)
            for(int j = 0; j < MAX_GENRES; j++)
                adj[i][j] = false;
    }

    void addGenre(string g) { if(count < MAX_GENRES) genres[count++] = g; }

    void addConnection(string g1, string g2)
    {
        int i = getIdx(g1), j = getIdx(g2);
        if(i != -1 && j != -1) { adj[i][j] = true; adj[j][i] = true; }
    }

    void BFS(string start)
    {
        int s = getIdx(start);
        if(s == -1) { cout<<"  Genre not found."<<endl; return; }
        bool visited[MAX_GENRES] = {false};
        int  q[MAX_GENRES], f = 0, r = -1;
        q[++r] = s; visited[s] = true;
        cout<<"\n  [BFS from '"<<start<<"']"<<endl;
        while(f <= r)
        {
            int c = q[f++];
            cout<<"  -> "<<genres[c]<<endl;
            for(int i = 0; i < count; i++)
                if(adj[c][i] && !visited[i]) { q[++r] = i; visited[i] = true; }
        }
    }

    void DFS(string start)
    {
        int s = getIdx(start);
        if(s == -1) { cout<<"  Genre not found."<<endl; return; }
        bool visited[MAX_GENRES] = {false};
        cout<<"\n  [DFS from '"<<start<<"']"<<endl;
        DFSHelper(s, visited);
    }

    void showGenres()
    {
        cout<<"\n  Genres: ";
        for(int i = 0; i < count; i++) cout<<genres[i]<<(i<count-1?", ":"");
        cout<<endl;
    }
};

        //Muqadas END

// -- SORTING FUNCTIONS
void linearSearch(Song arr[], int n, string artist)
{
    cout<<"\n  [Linear Search by Artist]"<<endl;
    bool found = false;
    for(int i = 0; i < n; i++)
        if(arr[i].artist_name == artist)
        { cout<<"  Found: "<<arr[i].Song_name<<" | "<<arr[i].rating<<endl; found = true; }
    if(!found) cout<<"  Not found."<<endl;
}

void bubbleSort(Song arr[], int n)
{
    for(int i = 0; i < n-1; i++)
        for(int j = 0; j < n-i-1; j++)
            if(arr[j].duration > arr[j+1].duration)
            { Song t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t; }
    cout<<"\n  [Bubble Sort — by Duration]"<<endl;
    for(int i = 0; i < n; i++)
        cout<<"  "<<i+1<<". "<<arr[i].Song_name<<" ["<<arr[i].duration/60<<":"<<arr[i].duration%60<<"]"<<endl;
}

void selectionSort(Song arr[], int n)
{
    for(int i = 0; i < n-1; i++)
    {
        int m = i;
        for(int j = i+1; j < n; j++) if(arr[j].artist_name < arr[m].artist_name) m = j;
        Song t = arr[i]; arr[i] = arr[m]; arr[m] = t;
    }
    cout<<"\n  [Selection Sort — by Artist]"<<endl;
    for(int i = 0; i < n; i++) cout<<"  "<<i+1<<". "<<arr[i].artist_name<<" - "<<arr[i].Song_name<<endl;
}

void insertionSort(Song arr[], int n)
{
    for(int i = 1; i < n; i++)
    {
        Song key = arr[i]; int j = i-1;
        while(j >= 0 && arr[j].Song_name > key.Song_name) { arr[j+1] = arr[j]; j--; }
        arr[j+1] = key;
    }
    cout<<"\n  [Insertion Sort — by Name]"<<endl;
    for(int i = 0; i < n; i++) cout<<"  "<<i+1<<". "<<arr[i].Song_name<<endl;
}

int partition(Song arr[], int low, int high)
{
    float pivot = arr[high].rating; int i = low-1;
    for(int j = low; j < high; j++)
        if(arr[j].rating > pivot) { i++; Song t=arr[i]; arr[i]=arr[j]; arr[j]=t; }
    Song t = arr[i+1]; arr[i+1] = arr[high]; arr[high] = t;
    return i+1;
}
void quickSort(Song arr[], int low, int high)
{
    if(low < high) { int p = partition(arr,low,high); quickSort(arr,low,p-1); quickSort(arr,p+1,high); }
}
void quickSortDisplay(Song arr[], int n)
{
    quickSort(arr, 0, n-1);
    cout<<"\n  [Quick Sort — by Rating]"<<endl;
    for(int i = 0; i < n; i++) cout<<"  "<<i+1<<". "<<arr[i].Song_name<<" | "<<arr[i].rating<<endl;
}

// -- MAIN
int main()
{
    DoublyLinkedList playlist;
    Stack            history;
    Queue            requestQueue;
    AVLTree          songIndex;
    MaxHeap          heap;
    GenreGraph       genreGraph;
    Song             library[MAX_SONGS];
    int              libCount = 0;

    // genre graph setup
    genreGraph.addGenre("Pop");    genreGraph.addGenre("Hip-Hop");
    genreGraph.addGenre("R&B");    genreGraph.addGenre("Electronic");
    genreGraph.addGenre("Indie");  genreGraph.addGenre("Rock");
    genreGraph.addConnection("Pop","R&B");    genreGraph.addConnection("Pop","Indie");
    genreGraph.addConnection("Hip-Hop","R&B"); genreGraph.addConnection("Electronic","Pop");
    genreGraph.addConnection("Indie","Rock");

    // preload 5 sample songs
    Song s1; s1.Song_name="Bad Guy";         s1.artist_name="Billie Eilish"; s1.genre="Indie";   s1.duration=194; s1.rating=4.3;
    Song s2; s2.Song_name="Blinding Lights"; s2.artist_name="The Weeknd";    s2.genre="Pop";     s2.duration=202; s2.rating=4.8;
    Song s3; s3.Song_name="HUMBLE.";         s3.artist_name="Kendrick";      s3.genre="Hip-Hop"; s3.duration=177; s3.rating=4.9;
    Song s4; s4.Song_name="Levitating";      s4.artist_name="Dua Lipa";      s4.genre="Pop";     s4.duration=203; s4.rating=4.5;
    Song s5; s5.Song_name="Starboy";         s5.artist_name="The Weeknd";    s5.genre="R&B";     s5.duration=230; s5.rating=4.6;
    Song preload[] = {s1,s2,s3,s4,s5};
    for(int i = 0; i < 5; i++)
    {
        playlist.addSong(preload[i]);
        songIndex.insert(preload[i]);
        heap.insert(preload[i]);
        library[libCount++] = preload[i];
    }
    history.push(library[0]);

    cout<<"\n================================"<<endl;
    cout<<"  Spotify Playlist Engine"<<endl;
    cout<<"  DSA Lab | SZABIST 3-B"<<endl;
    cout<<"================================"<<endl;

    int choice;
    do
    {
        cout<<"\n===== MAIN MENU ====="<<endl;
        cout<<"1.  Add New Song"<<endl;
        cout<<"2.  Play Next"<<endl;
        cout<<"3.  Play Previous"<<endl;
        cout<<"4.  Show Playlist"<<endl;
        cout<<"5.  Request Song (Queue)"<<endl;
        cout<<"6.  View History (Stack)"<<endl;
        cout<<"7.  Search by Name (Binary)"<<endl;
        cout<<"8.  Search by Artist (Linear)"<<endl;
        cout<<"9.  View All Songs A-Z (AVL)"<<endl;
        cout<<"10. Top Recommendation (Heap)"<<endl;
        cout<<"11. Genre BFS / DFS"<<endl;
        cout<<"12. Sort Songs"<<endl;
        cout<<"0.  Exit"<<endl;
        cout<<"Enter: "; cin>>choice; cout<<endl;

        if(choice == 1)
        {
            Song ns; cin.ignore();
            cout<<"Name     : "; getline(cin,ns.Song_name);
            cout<<"Artist   : "; getline(cin,ns.artist_name);
            cout<<"Genre    : "; getline(cin,ns.genre);
            cout<<"Duration : "; cin>>ns.duration;
            cout<<"Rating   : "; cin>>ns.rating;
            playlist.addSong(ns); songIndex.insert(ns); heap.insert(ns);
            if(libCount < MAX_SONGS) library[libCount++] = ns;
        }
        else if(choice == 2)
        {
            Song before = playlist.getCurrentSong();
            if(playlist.playNext() && before.Song_name != "") history.push(before);
        }
        else if(choice == 3)
        {
            Song before = playlist.getCurrentSong();
            if(playlist.playPrev() && before.Song_name != "") history.push(before);
        }
        else if(choice == 4)  { playlist.display(); }
        else if(choice == 5)
        {
            cout<<"1. Add to queue  2. Play next  3. View queue"<<endl;
            cout<<"Enter: "; int sub; cin>>sub;
            if(sub == 1)
            {
                for(int i=0;i<libCount;i++) cout<<"  "<<i+1<<". "<<library[i].Song_name<<endl;
                cout<<"Pick: "; int r; cin>>r;
                if(r>=1&&r<=libCount) requestQueue.enqueue(library[r-1]);
            }
            else if(sub == 2)
            {
                Song nx = requestQueue.dequeue();
                if(nx.Song_name != "") { cout<<"  Playing: "<<nx.Song_name<<endl; history.push(nx); }
            }
            else if(sub == 3) cout<<"  Feature removed."<<endl;
        }
        else if(choice == 6)  { history.displayHistory(); }
        else if(choice == 7)
        {
            cin.ignore(); string nm;
            cout<<"Song name: "; getline(cin,nm);
            songIndex.binarySearch(nm);
        }
        else if(choice == 8)
        {
            cin.ignore(); string ar;
            cout<<"Artist: "; getline(cin,ar);
            linearSearch(library,libCount,ar);
        }
        else if(choice == 9)  { songIndex.displaySorted(); }
        else if(choice == 10) { heap.getTopRated(); }
        else if(choice == 11)
        {
            genreGraph.showGenres();
            cout<<"1. BFS  2. DFS  Enter: "; int sub; cin>>sub;
            cin.ignore(); string g;
            cout<<"Genre: "; getline(cin,g);
            if(sub==1) genreGraph.BFS(g);
            else       genreGraph.DFS(g);
        }
        else if(choice == 12)
        {
            cout<<"1.Bubble  2.Selection  3.Insertion  4.Quick"<<endl;
            cout<<"Enter: "; int sub; cin>>sub;
            if(libCount == 0) { cout<<"  No songs."<<endl; }
            else
            {
                Song temp[MAX_SONGS];
                for(int i=0;i<libCount;i++) temp[i]=library[i];
                if(sub==1)      bubbleSort(temp,libCount);
                else if(sub==2) selectionSort(temp,libCount);
                else if(sub==3) insertionSort(temp,libCount);
                else if(sub==4) quickSortDisplay(temp,libCount);
            }
        }
        else if(choice != 0) cout<<"  Invalid."<<endl;

    }while(choice != 0);

    cout<<"\n  Goodbye!"<<endl;
    return 0;
}
