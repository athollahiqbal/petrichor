import { Session, Challenge, Question } from './types';

// Generate mock challenges
const generateMockChallenges = (level: string, count: number): Challenge[] => {
  const challenges: Challenge[] = [];
  
  for (let i = 1; i <= count; i++) {
    const hasNestedQuestion = i % 3 === 0; // Every 3rd challenge has nested questions
    const questions: Question[] = [];
    
    // Generate 5 questions per challenge
    for (let q = 1; q <= 5; q++) {
      if (q === 3 && hasNestedQuestion) {
        // Create a nested question
        questions.push({
          id: `q${q}`,
          number: q,
          type: 'nested',
          hasNested: true,
          subQuestions: [
            { id: `q${q}a`, label: 'a', correctAnswer: '42' },
            { id: `q${q}b`, label: 'b', correctAnswer: '18' },
            { id: `q${q}c`, label: 'c', correctAnswer: '25' },
            { id: `q${q}d`, label: 'd', correctAnswer: '67' },
          ]
        });
      } else {
        const types = ['fill_in_blank', 'exact_number', 'circle_shade', 'matching'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        questions.push({
          id: `q${q}`,
          number: q,
          type: randomType as any,
          correctAnswer: String(Math.floor(Math.random() * 100)),
          hasNested: false
        });
      }
    }
    
    const score = i <= 3 ? (i === 2 ? 85 : i === 3 ? undefined : 100) : undefined;
    
    challenges.push({
      id: `challenge-${level}-${i}`,
      name: `Challenge ${i}`,
      level: level,
      totalQuestions: 5,
      currentScore: score,
      questions: questions,
      maxPages: Math.floor(Math.random() * 3) + 2 // 2-5 pages
    });
  }
  
  return challenges;
};

// Mock session data
export const mockSession: Session = {
  id: 'session-1',
  name: 'Mathematics Session - Class 5A',
  date: '2025-11-14',
  students: [
    {
      id: 'student-1',
      name: 'Ahmad Zaki',
      currentLevel: 'Level 2A',
      avatarColor: '#3b82f6',
      availableChallenges: generateMockChallenges('2A', 8)
    },
    {
      id: 'student-2',
      name: 'Siti Nurhaliza',
      currentLevel: 'Level 3B',
      avatarColor: '#ec4899',
      availableChallenges: generateMockChallenges('3B', 10)
    },
    {
      id: 'student-3',
      name: 'Budi Santoso',
      currentLevel: 'Level 2A',
      avatarColor: '#10b981',
      availableChallenges: generateMockChallenges('2A', 8)
    },
    {
      id: 'student-4',
      name: 'Dewi Lestari',
      currentLevel: 'Level 4A',
      avatarColor: '#f59e0b',
      availableChallenges: generateMockChallenges('4A', 12)
    },
    {
      id: 'student-5',
      name: 'Rudi Hermawan',
      currentLevel: 'Level 3A',
      avatarColor: '#8b5cf6',
      availableChallenges: generateMockChallenges('3A', 9)
    },
    {
      id: 'student-6',
      name: 'Maya Angelina',
      currentLevel: 'Level 2B',
      avatarColor: '#ef4444',
      availableChallenges: generateMockChallenges('2B', 7)
    }
  ]
};

// Simulate AI processing - this would normally be done by backend
export const simulateAIProcessing = (challenge: Challenge): Challenge => {
  const processedQuestions = challenge.questions.map(q => {
    if (q.hasNested && q.subQuestions) {
      // Process nested questions
      const processedSubs = q.subQuestions.map(sq => {
        // Simulate AI reading - 80% accuracy
        const isAccurate = Math.random() > 0.2;
        const studentAnswer = isAccurate ? sq.correctAnswer : String(Math.floor(Math.random() * 100));
        return {
          ...sq,
          studentAnswer,
          isCorrect: studentAnswer === sq.correctAnswer
        };
      });
      return {
        ...q,
        subQuestions: processedSubs
      };
    } else {
      // Process regular questions
      // Simulate AI reading - 85% accuracy
      const isAccurate = Math.random() > 0.15;
      const studentAnswer = isAccurate ? q.correctAnswer : String(Math.floor(Math.random() * 100));
      return {
        ...q,
        studentAnswer,
        isCorrect: studentAnswer === q.correctAnswer
      };
    }
  });
  
  return {
    ...challenge,
    questions: processedQuestions
  };
};

// Calculate score with proration for nested questions
export const calculateScore = (challenge: Challenge): number => {
  let totalScore = 0;
  let totalQuestions = 0;
  
  challenge.questions.forEach(q => {
    if (q.hasNested && q.subQuestions) {
      totalQuestions += 1;
      const correctSubs = q.subQuestions.filter(sq => sq.isCorrect).length;
      const totalSubs = q.subQuestions.length;
      totalScore += correctSubs / totalSubs;
    } else {
      totalQuestions += 1;
      if (q.isCorrect) {
        totalScore += 1;
      }
    }
  });
  
  return totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;
};

// Count correct/incorrect for display
export const getCorrectIncorrectCount = (challenge: Challenge): { correct: number; incorrect: number } => {
  let correct = 0;
  let incorrect = 0;
  
  challenge.questions.forEach(q => {
    if (q.hasNested && q.subQuestions) {
      const allCorrect = q.subQuestions.every(sq => sq.isCorrect);
      if (allCorrect) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    } else {
      if (q.isCorrect) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    }
  });
  
  return { correct, incorrect };
};
