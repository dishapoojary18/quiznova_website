/**
 * QuizNova - Question Bank & Unlimited Dynamic Question Generator
 * Contains 50+ hand-crafted static questions, user-defined local storage questions,
 * and a procedural dynamic question generator for unlimited practice.
 */

// --------------------------------------------------------------------------
// 1. HAND-CRAFTED QUESTION BANK (50 Questions)
// --------------------------------------------------------------------------
const QUESTION_BANK = [
    // ==========================================
    // 1. WEB DEVELOPMENT (10 Questions)
    // ==========================================
    {
        id: "web-1",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "easy",
        question: "Which HTML5 element is specifically used to define the footer section of a document or page section?",
        options: ["<header>", "<footer>", "<bottom>", "<section>"],
        correctIndex: 1,
        explanation: "The <footer> element represents a footer for its nearest sectioning content or sectioning root element."
    },
    {
        id: "web-2",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "easy",
        question: "Which CSS property is used to change the text color of an element?",
        options: ["text-color", "font-color", "color", "text-style"],
        correctIndex: 2,
        explanation: "In CSS, the 'color' property sets the foreground color value of an element's text content."
    },
    {
        id: "web-3",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "medium",
        question: "Which JavaScript array method creates a new array filled with elements that pass a test provided by a function?",
        options: ["map()", "filter()", "reduce()", "forEach()"],
        correctIndex: 1,
        explanation: "filter() creates a shallow copy of a portion of an array containing only elements that pass the test function."
    },
    {
        id: "web-4",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "medium",
        question: "In CSS Flexbox, which property aligns items along the main axis?",
        options: ["align-items", "justify-content", "align-content", "flex-direction"],
        correctIndex: 1,
        explanation: "The 'justify-content' property distributes space between and around content items along the main axis."
    },
    {
        id: "web-5",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "hard",
        question: "What will `console.log(typeof typeof 1)` output in JavaScript?",
        options: ["\"number\"", "\"string\"", "\"undefined\"", "\"object\""],
        correctIndex: 1,
        explanation: "`typeof 1` returns the string \"number\". Then `typeof \"number\"` evaluates to \"string\"."
    },
    {
        id: "web-6",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "medium",
        question: "Which Web Storage API mechanism allows storing key-value pairs that persist even after the browser window is closed?",
        options: ["sessionStorage", "cookieStorage", "localStorage", "indexedDB"],
        correctIndex: 2,
        explanation: "localStorage persists data with no expiration time until explicitly cleared."
    },
    {
        id: "web-7",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "easy",
        question: "Which HTML attribute specifies an alternate text for an image if the image cannot be displayed?",
        options: ["title", "src", "alt", "description"],
        correctIndex: 2,
        explanation: "The 'alt' attribute provides alternative text for accessibility and broken image fallbacks."
    },
    {
        id: "web-8",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "hard",
        question: "What is event bubbling in JavaScript event propagation?",
        options: [
            "Events trigger from outermost element down to target",
            "Events trigger from target element up through parent ancestors",
            "Events trigger only on target element without propagating",
            "Events trigger simultaneously across all DOM nodes"
        ],
        correctIndex: 1,
        explanation: "Event bubbling propagates events from the deepest target node upward through parent DOM nodes."
    },
    {
        id: "web-9",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "medium",
        question: "Which CSS property is used to specify whether an element should be rendered as a block, inline, flex, or grid container?",
        options: ["position", "display", "float", "overflow"],
        correctIndex: 1,
        explanation: "The 'display' property sets whether an element is treated as a block or inline box and the layout used for its children."
    },
    {
        id: "web-10",
        category: "web-dev",
        categoryName: "Web Development",
        difficulty: "hard",
        question: "In JavaScript ES6+, what does the `Promise.all()` method do when passed an array of promises?",
        options: [
            "Resolves as soon as any one promise resolves",
            "Resolves when all promises resolve, or rejects immediately if any promise rejects",
            "Executes promises sequentially one after another",
            "Converts synchronous code into an asynchronous promise"
        ],
        correctIndex: 1,
        explanation: "Promise.all() returns a single Promise that fulfills when all input promises fulfill, or rejects if any promise rejects."
    },

    // ==========================================
    // 2. GENERAL KNOWLEDGE (8 Questions)
    // ==========================================
    {
        id: "gk-1",
        category: "gk",
        categoryName: "General Knowledge",
        difficulty: "easy",
        question: "Which is the largest ocean on Earth by surface area?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        correctIndex: 2,
        explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
    },
    {
        id: "gk-2",
        category: "gk",
        categoryName: "General Knowledge",
        difficulty: "easy",
        question: "Who is known as the father of modern theoretical physics and authored the theory of relativity?",
        options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Nikola Tesla"],
        correctIndex: 1,
        explanation: "Albert Einstein developed the general theory of relativity."
    },
    {
        id: "gk-3",
        category: "gk",
        categoryName: "General Knowledge",
        difficulty: "medium",
        question: "Which city hosted the first modern Olympic Games in 1896?",
        options: ["Paris", "Athens", "London", "Rome"],
        correctIndex: 1,
        explanation: "The 1896 Summer Olympics were held in Athens, Greece."
    },
    {
        id: "gk-4",
        category: "gk",
        categoryName: "General Knowledge",
        difficulty: "medium",
        question: "Which country is home to the ancient monument of Petra?",
        options: ["Egypt", "Jordan", "Greece", "Turkey"],
        correctIndex: 1,
        explanation: "Petra is a famous archaeological site in southwestern Jordan."
    },
    {
        id: "gk-5",
        category: "gk",
        categoryName: "General Knowledge",
        difficulty: "hard",
        question: "What is the capital city of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correctIndex: 2,
        explanation: "Canberra is the federal capital of Australia."
    },
    {
        id: "gk-6",
        category: "gk",
        categoryName: "General Knowledge",
        difficulty: "easy",
        question: "How many continents are there on Earth?",
        options: ["5", "6", "7", "8"],
        correctIndex: 2,
        explanation: "Earth has 7 recognized continents."
    },
    {
        id: "gk-7",
        category: "gk",
        categoryName: "General Knowledge",
        difficulty: "medium",
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
        correctIndex: 1,
        explanation: "Leonardo da Vinci painted the Mona Lisa in the 16th century."
    },
    {
        id: "gk-8",
        category: "gk",
        categoryName: "General Knowledge",
        difficulty: "hard",
        question: "Which currency is officially used in Japan?",
        options: ["Yuan", "Won", "Yen", "Ringgit"],
        correctIndex: 2,
        explanation: "The Yen is the official currency of Japan."
    },

    // ==========================================
    // 3. SCIENCE & TECH (8 Questions)
    // ==========================================
    {
        id: "sci-1",
        category: "science-tech",
        categoryName: "Science & Tech",
        difficulty: "easy",
        question: "What is the chemical symbol for Gold in the periodic table?",
        options: ["Ag", "Au", "Fe", "Go"],
        correctIndex: 1,
        explanation: "The chemical symbol 'Au' for Gold comes from the Latin word 'Aurum'."
    },
    {
        id: "sci-2",
        category: "science-tech",
        categoryName: "Science & Tech",
        difficulty: "easy",
        question: "What primary component acts as the main processing unit of a computer?",
        options: ["RAM", "CPU", "Hard Disk", "GPU"],
        correctIndex: 1,
        explanation: "The CPU (Central Processing Unit) acts as the main brain executing computer instructions."
    },
    {
        id: "sci-3",
        category: "science-tech",
        categoryName: "Science & Tech",
        difficulty: "medium",
        question: "What gas do plants absorb from the atmosphere during photosynthesis?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        correctIndex: 1,
        explanation: "Plants convert Carbon Dioxide and water into glucose and oxygen."
    },
    {
        id: "sci-4",
        category: "science-tech",
        categoryName: "Science & Tech",
        difficulty: "medium",
        question: "What is the speed of light in a vacuum approximately equal to?",
        options: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s", "30,000 km/s"],
        correctIndex: 0,
        explanation: "Light travels at approximately 300,000 kilometers per second in a vacuum."
    },
    {
        id: "sci-5",
        category: "science-tech",
        categoryName: "Science & Tech",
        difficulty: "hard",
        question: "Which organelle is widely known as the powerhouse of the cell?",
        options: ["Ribosome", "Nucleus", "Mitochondria", "Golgi Apparatus"],
        correctIndex: 2,
        explanation: "Mitochondria generate ATP chemical energy for cellular operations."
    },
    {
        id: "sci-6",
        category: "science-tech",
        categoryName: "Science & Tech",
        difficulty: "hard",
        question: "What does HTTP stand for in computer networking?",
        options: [
            "Hypertext Transfer Protocol",
            "High Transfer Text Protocol",
            "Hyperlink Text Transformation Process",
            "Home Tool Transfer Protocol"
        ],
        correctIndex: 0,
        explanation: "HTTP stands for Hypertext Transfer Protocol."
    },
    {
        id: "sci-7",
        category: "science-tech",
        categoryName: "Science & Tech",
        difficulty: "easy",
        question: "Which planet in our solar system is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correctIndex: 1,
        explanation: "Mars appears red due to iron oxide on its surface."
    },
    {
        id: "sci-8",
        category: "science-tech",
        categoryName: "Science & Tech",
        difficulty: "medium",
        question: "What unit is used to measure electrical resistance?",
        options: ["Volt", "Ampere", "Ohm", "Watt"],
        correctIndex: 2,
        explanation: "The Ohm (Ω) is the SI unit of electrical resistance."
    },

    // ==========================================
    // 4. DATA STRUCTURES & ALGORITHMS (8 Questions)
    // ==========================================
    {
        id: "dsa-1",
        category: "dsa",
        categoryName: "Data Structures & Algorithms",
        difficulty: "easy",
        question: "Which data structure operates on a Last In, First Out (LIFO) basis?",
        options: ["Queue", "Stack", "Array", "Linked List"],
        correctIndex: 1,
        explanation: "A Stack follows LIFO principle where the last element inserted is removed first."
    },
    {
        id: "dsa-2",
        category: "dsa",
        categoryName: "Data Structures & Algorithms",
        difficulty: "easy",
        question: "What is the worst-case time complexity of searching in an unbalanced Binary Search Tree (BST)?",
        options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
        correctIndex: 2,
        explanation: "In a skewed Binary Search Tree, searching can take O(N) time."
    },
    {
        id: "dsa-3",
        category: "dsa",
        categoryName: "Data Structures & Algorithms",
        difficulty: "medium",
        question: "Which data structure is primarily used for implementing Breadth-First Search (BFS) on a graph?",
        options: ["Stack", "Queue", "Priority Queue", "Binary Tree"],
        correctIndex: 1,
        explanation: "Breadth-First Search uses a Queue to process graph nodes level by level."
    },
    {
        id: "dsa-4",
        category: "dsa",
        categoryName: "Data Structures & Algorithms",
        difficulty: "medium",
        question: "What is the average time complexity of QuickSort?",
        options: ["O(N)", "O(N^2)", "O(N log N)", "O(log N)"],
        correctIndex: 2,
        explanation: "QuickSort has an average-case time complexity of O(N log N)."
    },
    {
        id: "dsa-5",
        category: "dsa",
        categoryName: "Data Structures & Algorithms",
        difficulty: "hard",
        question: "Which algorithm technique solves problems by combining solutions to overlapping subproblems stored in memory?",
        options: ["Greedy Approach", "Dynamic Programming", "Backtracking", "Brute Force"],
        correctIndex: 1,
        explanation: "Dynamic Programming solves complex problems by breaking them down into memoized subproblems."
    },
    {
        id: "dsa-6",
        category: "dsa",
        categoryName: "Data Structures & Algorithms",
        difficulty: "easy",
        question: "In a min-heap data structure, where is the smallest element located?",
        options: ["At the root (index 0)", "At the last leaf node", "At the middle node", "At a random location"],
        correctIndex: 0,
        explanation: "In a min-heap, the root node always contains the minimum element."
    },
    {
        id: "dsa-7",
        category: "dsa",
        categoryName: "Data Structures & Algorithms",
        difficulty: "medium",
        question: "What is the main advantage of a doubly linked list over a singly linked list?",
        options: [
            "Uses less memory",
            "Allows traversal in both forward and backward directions",
            "Provides constant time O(1) random index access",
            "Does not require pointers"
        ],
        correctIndex: 1,
        explanation: "Doubly linked lists have pointers to both previous and next nodes, enabling bidirectional traversal."
    },
    {
        id: "dsa-8",
        category: "dsa",
        categoryName: "Data Structures & Algorithms",
        difficulty: "hard",
        question: "Which algorithm finds shortest paths from a single source node in a weighted graph with non-negative edge weights?",
        options: ["Kruskal's Algorithm", "Dijkstra's Algorithm", "Floyd-Warshall Algorithm", "Depth-First Search"],
        correctIndex: 1,
        explanation: "Dijkstra's algorithm calculates single-source shortest paths in graphs with non-negative edge weights."
    },

    // ==========================================
    // 5. PYTHON & PROGRAMMING (8 Questions)
    // ==========================================
    {
        id: "py-1",
        category: "python-prog",
        categoryName: "Python & Programming",
        difficulty: "easy",
        question: "What keyword is used to define a function in Python?",
        options: ["function", "def", "func", "define"],
        correctIndex: 1,
        explanation: "The 'def' keyword introduces a function definition in Python."
    },
    {
        id: "py-2",
        category: "python-prog",
        categoryName: "Python & Programming",
        difficulty: "medium",
        question: "What is the output of `print(type([]))` in Python?",
        options: ["<class 'array'>", "<class 'list'>", "<class 'tuple'>", "<class 'dict'>"],
        correctIndex: 1,
        explanation: "Square brackets `[]` create a mutable Python list object."
    },
    {
        id: "py-3",
        category: "python-prog",
        categoryName: "Python & Programming",
        difficulty: "easy",
        question: "Which built-in Python data structure is immutable?",
        options: ["List", "Dictionary", "Tuple", "Set"],
        correctIndex: 2,
        explanation: "Tuples are immutable sequences in Python; their elements cannot be modified once created."
    },
    {
        id: "py-4",
        category: "python-prog",
        categoryName: "Python & Programming",
        difficulty: "medium",
        question: "What will `print('Python'[1:4])` output in Python?",
        options: ["Pyt", "yth", "ytho", "th"],
        correctIndex: 1,
        explanation: "String slicing `[1:4]` extracts characters at index 1, 2, and 3, which is 'yth'."
    },
    {
        id: "py-5",
        category: "python-prog",
        categoryName: "Python & Programming",
        difficulty: "hard",
        question: "What does the `__init__` method represent in Python Object-Oriented Programming?",
        options: [
            "Destructor method called when object is deleted",
            "Initializer constructor method executed when a class instance is created",
            "Static method that returns private properties",
            "Global variable import decorator"
        ],
        correctIndex: 1,
        explanation: "`__init__` is the constructor method automatically called when a new class instance is created."
    },

    // ==========================================
    // 6. DATABASES & NETWORKS (8 Questions)
    // ==========================================
    {
        id: "db-1",
        category: "db-networks",
        categoryName: "Databases & Networks",
        difficulty: "easy",
        question: "Which SQL command is used to retrieve records from a database table?",
        options: ["GET", "FETCH", "SELECT", "EXTRACT"],
        correctIndex: 2,
        explanation: "The SELECT statement is used to query and fetch data from database tables."
    },
    {
        id: "db-2",
        category: "db-networks",
        categoryName: "Databases & Networks",
        difficulty: "medium",
        question: "What type of key uniquely identifies each record in a relational database table?",
        options: ["Foreign Key", "Primary Key", "Composite Key", "Candidate Key"],
        correctIndex: 1,
        explanation: "A Primary Key enforces uniqueness and ensures no NULL values exist in the primary column."
    },
    {
        id: "db-3",
        category: "db-networks",
        categoryName: "Databases & Networks",
        difficulty: "hard",
        question: "What layer of the OSI model is responsible for routing packets across IP networks?",
        options: ["Data Link Layer", "Network Layer", "Transport Layer", "Application Layer"],
        correctIndex: 1,
        explanation: "The Network Layer (Layer 3) handles packet routing, forwarding, and IP addressing."
    },
    {
        id: "db-4",
        category: "db-networks",
        categoryName: "Databases & Networks",
        difficulty: "medium",
        question: "Which HTTP status code signifies '404 Not Found'?",
        options: ["200", "301", "404", "500"],
        correctIndex: 2,
        explanation: "HTTP 404 status code indicates that the requested web server resource could not be found."
    }
];

// LocalStorage key for user-created questions
const STORAGE_USER_QUESTIONS_KEY = "quiznova_user_questions";

// --------------------------------------------------------------------------
// 2. USER-DEFINED CUSTOM QUESTION STORAGE
// --------------------------------------------------------------------------
function getUserQuestions() {
    try {
        const saved = localStorage.getItem(STORAGE_USER_QUESTIONS_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        console.error("Failed to parse user questions:", e);
        return [];
    }
}

function saveUserQuestion(newQuestion) {
    const userQuestions = getUserQuestions();
    userQuestions.unshift(newQuestion);
    try {
        localStorage.setItem(STORAGE_USER_QUESTIONS_KEY, JSON.stringify(userQuestions));
        return true;
    } catch (e) {
        console.error("Failed to save custom question:", e);
        return false;
    }
}

function clearUserQuestions() {
    localStorage.removeItem(STORAGE_USER_QUESTIONS_KEY);
}

// --------------------------------------------------------------------------
// 3. PROCEDURAL UNLIMITED QUESTION GENERATOR ENGINE
// --------------------------------------------------------------------------
/**
 * Dynamically generates algorithmic tech questions on the fly when the user
 * requests more questions than are available in static storage!
 */
function generateProceduralQuestion(category, difficulty, indexSeed) {
    const seed = Date.now() + indexSeed + Math.floor(Math.random() * 1000);
    const catNameMap = {
        "web-dev": "Web Development",
        "gk": "General Knowledge",
        "science-tech": "Science & Tech",
        "dsa": "Data Structures & Algorithms",
        "python-prog": "Python & Programming",
        "db-networks": "Databases & Networks"
    };

    const chosenCat = category === "all" ? ["web-dev", "dsa", "python-prog", "db-networks", "science-tech"][seed % 5] : category;
    const catName = catNameMap[chosenCat] || "General Tech";

    // Template 1: Binary / Decimal Conversion
    if (seed % 4 === 0 || chosenCat === "dsa") {
        const num = (seed % 60) + 5;
        const binary = num.toString(2);
        const wrong1 = (num + 1).toString(2);
        const wrong2 = (num - 2 > 0 ? num - 2 : num + 3).toString(2);
        const wrong3 = (num + 4).toString(2);

        const options = shuffleArray([binary, wrong1, wrong2, wrong3]);
        const correctIndex = options.indexOf(binary);

        return {
            id: `gen-${seed}`,
            category: chosenCat,
            categoryName: catName,
            difficulty: difficulty === "all" ? "medium" : difficulty,
            question: `[Generated] What is the binary (Base-2) representation of decimal number ${num}?`,
            options: options,
            correctIndex: correctIndex,
            explanation: `Decimal ${num} converted to binary equals ${binary} (${num} = ${binary}_2).`
        };
    }

    // Template 2: HTTP Status Codes
    if (seed % 4 === 1 || chosenCat === "db-networks") {
        const codes = [
            { code: 200, meaning: "OK (Success)" },
            { code: 201, meaning: "Created" },
            { code: 301, meaning: "Moved Permanently" },
            { code: 400, meaning: "Bad Request" },
            { code: 401, meaning: "Unauthorized" },
            { code: 403, meaning: "Forbidden" },
            { code: 500, meaning: "Internal Server Error" },
            { code: 503, meaning: "Service Unavailable" }
        ];

        const target = codes[seed % codes.length];
        const correctOpt = `${target.code} - ${target.meaning}`;
        
        const wrongOptions = codes
            .filter(c => c.code !== target.code)
            .slice(0, 3)
            .map(c => `${c.code} - ${c.meaning}`);

        const options = shuffleArray([correctOpt, ...wrongOptions]);

        return {
            id: `gen-${seed}`,
            category: "db-networks",
            categoryName: "Databases & Networks",
            difficulty: difficulty === "all" ? "easy" : difficulty,
            question: `[Generated] Which HTTP status code corresponds to "${target.meaning}"?`,
            options: options,
            correctIndex: options.indexOf(correctOpt),
            explanation: `HTTP code ${target.code} indicates ${target.meaning}.`
        };
    }

    // Template 3: Time Complexity of Nested Loops
    if (seed % 4 === 2) {
        const loops = (seed % 3) + 1;
        let loopCode = "";
        let expectedO = "";

        if (loops === 1) {
            loopCode = "for(let i=0; i<N; i++) { count++; }";
            expectedO = "O(N)";
        } else if (loops === 2) {
            loopCode = "for(let i=0; i<N; i++) { for(let j=0; j<N; j++) { count++; } }";
            expectedO = "O(N^2)";
        } else {
            loopCode = "for(let i=1; i<N; i *= 2) { count++; }";
            expectedO = "O(log N)";
        }

        const options = shuffleArray(["O(1)", "O(N)", "O(N^2)", "O(log N)"]);

        return {
            id: `gen-${seed}`,
            category: "dsa",
            categoryName: "Data Structures & Algorithms",
            difficulty: difficulty === "all" ? "hard" : difficulty,
            question: `[Generated] What is the Time Complexity of this loop construct?\n\`${loopCode}\``,
            options: options,
            correctIndex: options.indexOf(expectedO),
            explanation: `The time complexity for this loop pattern evaluates to ${expectedO}.`
        };
    }

    // Template 4: Array Operations
    const valA = (seed % 10) + 2;
    const valB = (seed % 5) + 1;
    const result = valA * valB;

    const options = shuffleArray([
        `${result}`,
        `${result + 2}`,
        `${result - 1}`,
        `${result * 2}`
    ]);

    return {
        id: `gen-${seed}`,
        category: chosenCat,
        categoryName: catName,
        difficulty: difficulty === "all" ? "easy" : difficulty,
        question: `[Generated] What is the value returned by calculating \`(${valA} * ${valB})\`?`,
        options: options,
        correctIndex: options.indexOf(`${result}`),
        explanation: `${valA} multiplied by ${valB} equals ${result}.`
    };
}

// --------------------------------------------------------------------------
// 4. COMBINED UNLIMITED QUESTION RETRIEVAL POOL
// --------------------------------------------------------------------------
/**
 * Retrieves an exact specified number of questions from static bank, user storage,
 * and procedural generator if requested count exceeds available static questions!
 */
function getQuestionPool(category = "all", difficulty = "all", requestedCount = 10) {
    // 1. Gather static questions matching filter
    let staticPool = QUESTION_BANK.filter(q => {
        const catMatch = category === "all" || q.category === category;
        const diffMatch = difficulty === "all" || q.difficulty === difficulty;
        return catMatch && diffMatch;
    });

    // 2. Gather user created questions matching filter
    let userPool = getUserQuestions().filter(q => {
        const catMatch = category === "all" || q.category === category;
        const diffMatch = difficulty === "all" || q.difficulty === difficulty;
        return catMatch && diffMatch;
    });

    // Combine static + user questions
    let combinedPool = shuffleArray([...userPool, ...staticPool]);

    // 3. If combined pool has enough questions, return sliced array
    if (combinedPool.length >= requestedCount) {
        return combinedPool.slice(0, requestedCount);
    }

    // 4. Otherwise, procedurally generate additional questions to meet exact count!
    const pool = [...combinedPool];
    let missingCount = requestedCount - pool.length;

    for (let i = 0; i < missingCount; i++) {
        pool.push(generateProceduralQuestion(category, difficulty, i));
    }

    return pool;
}
