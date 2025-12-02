const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Enable CORS
app.use(cors());
app.use(express.json());

// Interview questions database
const questions = {
  'data-structures': [
    {
      category: 'data-structures',
      question: 'Explain the difference between an array and a linked list.',
      difficulty: 'easy',
      topics: ['arrays', 'linked-lists', 'memory'],
      discussUrl: 'https://www.geeksforgeeks.org/linked-list-vs-array/'
    },
    {
      category: 'data-structures',
      question: 'What is a hash table and how does collision resolution work?',
      difficulty: 'medium',
      topics: ['hashing', 'tables', 'algorithms'],
      discussUrl: 'https://www.geeksforgeeks.org/hashing-data-structure/'
    },
    {
      category: 'data-structures',
      question: 'Explain binary search trees and their time complexities.',
      difficulty: 'medium',
      topics: ['trees', 'searching', 'complexity'],
      discussUrl: 'https://www.geeksforgeeks.org/binary-search-tree-data-structure/'
    }
  ],

  algorithms: [
    {
      category: 'algorithms',
      question: 'Explain the difference between depth-first search and breadth-first search.',
      difficulty: 'medium',
      topics: ['graphs', 'searching', 'complexity'],
      discussUrl: 'https://www.geeksforgeeks.org/difference-between-bfs-and-dfs/'
    },
    {
      category: 'algorithms',
      question: 'What is the time complexity of quicksort and why?',
      difficulty: 'hard',
      topics: ['sorting', 'complexity', 'divide-and-conquer'],
      discussUrl: 'https://www.geeksforgeeks.org/quick-sort/'
    },
    {
      category: 'algorithms',
      question: 'Explain dynamic programming with an example.',
      difficulty: 'hard',
      topics: ['dynamic-programming', 'optimization', 'recursion'],
      discussUrl: 'https://www.geeksforgeeks.org/dynamic-programming/'
    }
  ],

  'operating-system': [
    {
      category: 'operating-system',
      question: 'What is the difference between a process and a thread?',
      difficulty: 'medium',
      topics: ['os', 'processes', 'threads'],
      discussUrl: 'https://www.geeksforgeeks.org/difference-between-process-and-thread/'
    },
    {
      category: 'operating-system',
      question: 'Explain context switching in operating systems.',
      difficulty: 'medium',
      topics: ['os', 'scheduling', 'performance'],
      discussUrl: 'https://www.geeksforgeeks.org/context-switching/'
    }
  ],

  'system-design': [
    {
      category: 'system-design',
      question: 'Design a URL shortener system.',
      difficulty: 'hard',
      topics: ['system-design', 'databases', 'scalability'],
      discussUrl: 'https://www.geeksforgeeks.org/design-a-url-shortening-service/'
    },
    {
      category: 'system-design',
      question: 'How would you design a rate limiter for an API?',
      difficulty: 'hard',
      topics: ['system-design', 'distributed-systems', 'algorithms'],
      discussUrl: 'https://www.geeksforgeeks.org/design-a-rate-limiter/'
    }
  ],

  flutter: [
    {
      category: 'flutter',
      question: 'Explain the difference between StatelessWidget and StatefulWidget.',
      difficulty: 'easy',
      topics: ['flutter', 'widgets', 'state-management'],
      discussUrl: 'https://docs.flutter.dev/ui/widgets-intro'
    },
    {
      category: 'flutter',
      question: 'How would you manage state in a medium-sized Flutter app?',
      difficulty: 'medium',
      topics: ['flutter', 'state-management', 'architecture'],
      discussUrl: 'https://riverpod.dev/'
    }
  ],

  'api-and-json': [
    {
      category: 'api-and-json',
      question: 'How do you call a REST API in Flutter using the http package?',
      difficulty: 'medium',
      topics: ['rest', 'json', 'http'],
      discussUrl: 'https://docs.flutter.dev/cookbook/networking/fetch-data'
    },
    {
      category: 'api-and-json',
      question: 'What is JSON serialization and how would you handle it in Dart?',
      difficulty: 'medium',
      topics: ['json', 'serialization', 'dart'],
      discussUrl: 'https://dart.dev/libraries/serialization/json'
    }
  ],

  networking: [
    {
      category: 'networking',
      question: 'Explain the difference between TCP and UDP.',
      difficulty: 'easy',
      topics: ['networking', 'protocols', 'tcp-udp'],
      discussUrl: 'https://www.geeksforgeeks.org/differences-between-tcp-and-udp/'
    },
    {
      category: 'networking',
      question: 'What is DNS and how does it work?',
      difficulty: 'medium',
      topics: ['networking', 'dns', 'web'],
      discussUrl: 'https://www.geeksforgeeks.org/dns-domain-name-system/'
    }
  ],

  'ci-cd': [
    {
      category: 'ci-cd',
      question: 'What is a CI/CD pipeline and why is it useful?',
      difficulty: 'medium',
      topics: ['devops', 'automation', 'pipelines'],
      discussUrl: 'https://learn.microsoft.com/azure/devops/pipelines/what-is-azure-pipelines'
    },
    {
      category: 'ci-cd',
      question: 'How would you add automated tests to a CI pipeline?',
      difficulty: 'medium',
      topics: ['testing', 'ci', 'automation'],
      discussUrl: 'https://martinfowler.com/articles/continuousIntegration.html'
    }
  ],

  'service-management': [
    {
      category: 'service-management',
      question: 'What is the purpose of an SLO and an SLA?',
      difficulty: 'medium',
      topics: ['sre', 'service-management', 'reliability'],
      discussUrl: 'https://sre.google/sre-book/service-level-objectives/'
    },
    {
      category: 'service-management',
      question: 'Explain incident severity levels (P1–P4) and how you would handle them.',
      difficulty: 'medium',
      topics: ['incidents', 'on-call', 'operations'],
      discussUrl: 'https://sre.google/sre-book/incident-response/'
    }
  ],

  cloud: [
    {
      category: 'cloud',
      question: 'Explain the difference between IaaS, PaaS, and SaaS.',
      difficulty: 'easy',
      topics: ['cloud', 'iaas', 'paas', 'saas'],
      discussUrl: 'https://www.geeksforgeeks.org/iaas-paas-saas-cloud-models/'
    },
    {
      category: 'cloud',
      question: 'How would you design an application to be cloud-native?',
      difficulty: 'hard',
      topics: ['cloud', 'microservices', 'devops'],
      discussUrl: 'https://12factor.net/'
    }
  ],

  behavioral: [
    {
      category: 'behavioral',
      question: 'Tell me about a time you failed and what you learned from it.',
      difficulty: 'medium',
      topics: ['behavioral', 'reflection', 'communication'],
      discussUrl: 'https://www.interviewbit.com/behavioral-interview-questions/'
    },
    {
      category: 'behavioral',
      question: 'Describe a conflict you had in a team and how you resolved it.',
      difficulty: 'medium',
      topics: ['behavioral', 'teamwork', 'communication'],
      discussUrl: 'https://www.themuse.com/advice/behavioral-interview-questions-answers-examples'
    }
  ]
};

// GET /interview-questions?category=ategory>
app.get('/interview-questions', (req, res) => {
  const { category } = req.query;

  if (!category) {
    return res.status(400).json({ error: 'Category parameter is required' });
  }

  const categoryQuestions = questions[category];
  if (!categoryQuestions || categoryQuestions.length === 0) {
    return res
      .status(404)
      .json({ error: `No questions found for category: ${category}` });
  }

  const randomQuestion =
    categoryQuestions[Math.floor(Math.random() * categoryQuestions.length)];
  res.json(randomQuestion);
});

// GET /categories
app.get('/categories', (req, res) => {
  res.json(Object.keys(questions));
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'API is running' });
});

app.listen(PORT, () => {
  console.log(`Interview API is running on http://localhost:${PORT}`);
  console.log(`Available categories: ${Object.keys(questions).join(', ')}`);
  console.log(
    `Test: http://localhost:${PORT}/interview-questions?category=data-structures`
  );
});
