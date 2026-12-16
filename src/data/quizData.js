const quizData = {
  DSA: [
    {
      question: 'Which data structure follows LIFO?',
      options: ['Queue', 'Stack', 'Array', 'Tree'],
      answer: 1
    },
    {
      question: 'Which data structure follows FIFO?',
      options: ['Stack', 'Tree', 'Queue', 'Graph'],
      answer: 2
    },
    {
      question: 'What is the time complexity of binary search?',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      answer: 1
    },
    {
      question: 'Which structure stores elements in indexed positions?',
      options: ['Array', 'Graph', 'Tree', 'Stack only'],
      answer: 0
    },
    {
      question: 'Which algorithm is used to sort elements?',
      options: ['Binary Search', 'Merge Sort', 'Linear Search', 'BFS'],
      answer: 1
    },
    {
      question: 'Which data structure is commonly used in recursion?',
      options: ['Queue', 'Stack', 'Graph', 'Hash Table'],
      answer: 1
    },
    {
      question: 'Which traversal visits the root first in a binary tree?',
      options: ['Inorder', 'Postorder', 'Preorder', 'Level order only'],
      answer: 2
    },
    {
      question: 'Which data structure represents nodes and edges?',
      options: ['Array', 'Stack', 'Graph', 'Queue'],
      answer: 2
    },
    {
      question: 'Which search checks elements one by one?',
      options: ['Binary Search', 'Linear Search', 'Heap Sort', 'Merge Sort'],
      answer: 1
    },
    {
      question: 'Which data structure is commonly used for BFS?',
      options: ['Stack', 'Queue', 'Heap', 'Array only'],
      answer: 1
    }
  ],

  Java: [
    {
      question: 'Which keyword declares a class in Java?',
      options: ['function', 'class', 'define', 'struct'],
      answer: 1
    },
    {
      question: 'Which method is the usual entry point of a Java application?',
      options: ['start()', 'run()', 'main()', 'init()'],
      answer: 2
    },
    {
      question: 'Which keyword creates an object?',
      options: ['make', 'new', 'create', 'object'],
      answer: 1
    },
    {
      question: 'Which type stores true or false?',
      options: ['int', 'char', 'boolean', 'String'],
      answer: 2
    },
    {
      question: 'Which symbol ends a Java statement?',
      options: [':', ';', ',', '.'],
      answer: 1
    },
    {
      question: 'Which keyword is used for inheritance between classes?',
      options: ['implements', 'inherits', 'extends', 'superclass'],
      answer: 2
    },
    {
      question: 'Which package contains the Scanner class?',
      options: ['java.io', 'java.util', 'java.net', 'java.sql'],
      answer: 1
    },
    {
      question: 'Which keyword prevents a class from being inherited?',
      options: ['static', 'final', 'private', 'void'],
      answer: 1
    },
    {
      question: 'Which loop executes while a condition is true?',
      options: ['if', 'while', 'switch', 'class'],
      answer: 1
    },
    {
      question: 'Java source files usually use which extension?',
      options: ['.class', '.html', '.java', '.js'],
      answer: 2
    }
  ],

  DBMS: [
    {
      question: 'What does DBMS stand for?',
      options: [
        'Database Management System',
        'Data Backup Management Service',
        'Digital Base Management System',
        'Database Monitoring Software'
      ],
      answer: 0
    },
    {
      question: 'Which language is commonly used to query relational databases?',
      options: ['HTML', 'SQL', 'CSS', 'XML'],
      answer: 1
    },
    {
      question: 'What uniquely identifies a row in a table?',
      options: ['Foreign key', 'Primary key', 'View', 'Index only'],
      answer: 1
    },
    {
      question: 'What does SQL stand for?',
      options: [
        'Structured Query Language',
        'Simple Question Language',
        'System Query Logic',
        'Standard Quick Language'
      ],
      answer: 0
    },
    {
      question: 'Which command retrieves data from a table?',
      options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'],
      answer: 2
    },
    {
      question: 'Which command adds a new row?',
      options: ['INSERT', 'SELECT', 'DROP', 'ALTER'],
      answer: 0
    },
    {
      question: 'Which key refers to a key in another table?',
      options: ['Primary key', 'Foreign key', 'Candidate key only', 'Super key only'],
      answer: 1
    },
    {
      question: 'What is a collection of related data called?',
      options: ['Database', 'Compiler', 'Browser', 'Algorithm'],
      answer: 0
    },
    {
      question: 'Which command changes existing data?',
      options: ['CREATE', 'UPDATE', 'SELECT', 'GRANT'],
      answer: 1
    },
    {
      question: 'Which command removes rows matching a condition?',
      options: ['DELETE', 'SELECT', 'INSERT', 'CREATE'],
      answer: 0
    }
  ],

  'Full Stack Development': [
    {
      question: 'What does HTML stand for?',
      options: [
        'HyperText Markup Language',
        'HighText Machine Language',
        'Hyper Transfer Main Language',
        'Home Tool Markup Language'
      ],
      answer: 0
    },
    {
      question: 'Which language styles web pages?',
      options: ['HTML', 'CSS', 'SQL', 'Java'],
      answer: 1
    },
    {
      question: 'Which language adds interactivity to web pages?',
      options: ['JavaScript', 'SQL', 'XML', 'CSS'],
      answer: 0
    },
    {
      question: 'What does CSS stand for?',
      options: [
        'Computer Style System',
        'Cascading Style Sheets',
        'Creative Styling Software',
        'Coded Sheet Syntax'
      ],
      answer: 1
    },
    {
      question: 'Which tool is commonly used to manage JavaScript packages?',
      options: ['npm', 'Paint', 'Excel', 'Notepad only'],
      answer: 0
    },
    {
      question: 'React is primarily used to build what?',
      options: ['Databases', 'User interfaces', 'Operating systems', 'Routers'],
      answer: 1
    },
    {
      question: 'Which HTML tag creates a hyperlink?',
      options: ['<p>', '<a>', '<h1>', '<img>'],
      answer: 1
    },
    {
      question: 'Which protocol is commonly used to load web pages?',
      options: ['HTTP', 'FTP only', 'SMTP only', 'SSH only'],
      answer: 0
    },
    {
      question: 'What does API stand for?',
      options: [
        'Application Programming Interface',
        'Applied Program Internet',
        'Application Process Integration',
        'Advanced Programming Instruction'
      ],
      answer: 0
    },
    {
      question: 'Which language is commonly used for browser scripting?',
      options: ['JavaScript', 'SQL', 'C only', 'Assembly only'],
      answer: 0
    }
  ]
};

export default quizData;