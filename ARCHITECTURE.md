# Architecture Overview

This document provides a technical overview of the AI Examination Flow prototype architecture.

## Technology Stack

### Core Technologies
- **React 18.2** - UI framework with hooks
- **TypeScript 5.2** - Type safety and better developer experience
- **Vite 5.0** - Fast build tool and dev server
- **React Router DOM 6.20** - Client-side routing

### Styling & UI
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Lucide React 0.294** - Icon library
- **Custom Design System** - Reusable button and card components

## Project Structure

```
/workspace
├── src/
│   ├── pages/                    # Page components (routes)
│   │   ├── SessionDetailPage.tsx     # Main session view
│   │   ├── UploadFlowPage.tsx        # Upload workflow
│   │   └── ReviewFlowPage.tsx        # Review workflow
│   ├── context/                  # Global state management
│   │   └── SessionContext.tsx        # Session state & actions
│   ├── types.ts                  # TypeScript type definitions
│   ├── mockData.ts               # Mock data & utilities
│   ├── App.tsx                   # Root component with routing
│   ├── main.tsx                  # Application entry point
│   └── index.css                 # Global styles & Tailwind
├── dist/                         # Build output (generated)
├── node_modules/                 # Dependencies (generated)
├── index.html                    # HTML entry point
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── postcss.config.js             # PostCSS configuration
├── .eslintrc.cjs                 # ESLint configuration
├── .gitignore                    # Git ignore rules
├── README.md                     # Main documentation
├── QUICKSTART.md                 # Quick start guide
├── FLOW_DOCUMENTATION.md         # Detailed flow documentation
└── ARCHITECTURE.md               # This file
```

## Component Architecture

### Page Components

#### 1. SessionDetailPage
**Purpose**: Main dashboard showing all students in a session

**Key Features**:
- Student list with avatars and status badges
- Summary dashboard (total, completed, processing, ready)
- Upload button for each student
- Review button (enabled when students are ready)

**State Management**:
- Consumes session context
- Reads student progress
- Triggers navigation to upload/review flows

#### 2. UploadFlowPage
**Purpose**: Multi-step wizard for uploading student answers

**Steps**:
1. **Select Challenges** - Choose which challenges student completed
2. **Upload Images** - Upload/capture images per challenge
3. **AI Processing** - Trigger and show processing status

**Key Features**:
- Progress indicator (3 steps)
- Challenge filtering (score < 100 or empty)
- Image preview with delete
- Page limit enforcement per challenge
- Automatic navigation

**State Management**:
- Local state for UI (current step, current challenge)
- Updates context on submission
- Triggers AI processing

#### 3. ReviewFlowPage
**Purpose**: Review AI-extracted answers and submit scores

**Key Features**:
- Side-by-side answer comparison
- Edit functionality for corrections
- Real-time score calculation
- Progress tracking across students/challenges
- Support for nested questions

**State Management**:
- Consumes and updates session context
- Local state for edits
- Automatic progression through challenges/students

### Context Layer

#### SessionContext
**Purpose**: Global state management for the entire session

**Provides**:
- `session`: Current session with all students
- `getStudent(id)`: Get student by ID
- `getStudentProgress(id)`: Get student's progress
- `updateStudentProgress(id, progress)`: Update progress
- `startAIProcessing(id)`: Trigger AI processing
- `completeReview(id, index, challenge)`: Submit reviewed challenge

**State Structure**:
```typescript
Session {
  id, name, date
  students: Student[] {
    id, name, level, avatarColor
    availableChallenges: Challenge[]
    progress?: {
      studentId
      selectedChallenges: Challenge[]
      uploads: ChallengeUpload[]
      status: ProcessingStatus
      currentChallengeIndex
      reviewedChallenges
    }
  }
}
```

## Data Flow

### Upload Flow

```
User clicks Upload
    ↓
UploadFlowPage loads
    ↓
User selects challenges
    ↓
updateStudentProgress({ selectedChallenges, status: 'uploading' })
    ↓
User uploads images (per challenge)
    ↓
User finishes last challenge
    ↓
updateStudentProgress({ status: 'processing' })
    ↓
startAIProcessing(studentId)
    ↓
(2s delay - simulated AI)
    ↓
updateStudentProgress({ 
  status: 'ready_for_review',
  selectedChallenges: processedChallenges 
})
    ↓
Navigate back to SessionDetailPage
```

### Review Flow

```
User clicks Review Answers
    ↓
ReviewFlowPage loads with first ready student
    ↓
Display first challenge of first student
    ↓
User reviews answers
    ↓
User (optionally) edits misread answers
    ↓
User clicks Submit & Continue
    ↓
completeReview(studentId, challengeIndex, editedChallenge)
    ↓
Calculate score and save
    ↓
Move to next challenge (or next student)
    ↓
Repeat until all done
    ↓
Navigate back to SessionDetailPage
```

## Key Algorithms

### 1. Score Calculation (with Proration)

```typescript
calculateScore(challenge: Challenge): number {
  let totalScore = 0;
  let totalQuestions = 0;
  
  challenge.questions.forEach(q => {
    if (q.hasNested && q.subQuestions) {
      totalQuestions += 1;
      const correctSubs = q.subQuestions.filter(sq => sq.isCorrect).length;
      const totalSubs = q.subQuestions.length;
      totalScore += correctSubs / totalSubs;  // Proration
    } else {
      totalQuestions += 1;
      if (q.isCorrect) {
        totalScore += 1;
      }
    }
  });
  
  return Math.round((totalScore / totalQuestions) * 100);
}
```

### 2. Correct/Incorrect Count

```typescript
getCorrectIncorrectCount(challenge: Challenge) {
  let correct = 0;
  let incorrect = 0;
  
  challenge.questions.forEach(q => {
    if (q.hasNested && q.subQuestions) {
      const allCorrect = q.subQuestions.every(sq => sq.isCorrect);
      if (allCorrect) correct += 1;
      else incorrect += 1;
    } else {
      if (q.isCorrect) correct += 1;
      else incorrect += 1;
    }
  });
  
  return { correct, incorrect };
}
```

### 3. AI Processing Simulation

```typescript
simulateAIProcessing(challenge: Challenge): Challenge {
  const processedQuestions = challenge.questions.map(q => {
    if (q.hasNested && q.subQuestions) {
      const processedSubs = q.subQuestions.map(sq => {
        // 80% accuracy for nested
        const isAccurate = Math.random() > 0.2;
        const studentAnswer = isAccurate 
          ? sq.correctAnswer 
          : String(Math.floor(Math.random() * 100));
        return {
          ...sq,
          studentAnswer,
          isCorrect: studentAnswer === sq.correctAnswer
        };
      });
      return { ...q, subQuestions: processedSubs };
    } else {
      // 85% accuracy for regular
      const isAccurate = Math.random() > 0.15;
      const studentAnswer = isAccurate 
        ? q.correctAnswer 
        : String(Math.floor(Math.random() * 100));
      return {
        ...q,
        studentAnswer,
        isCorrect: studentAnswer === q.correctAnswer
      };
    }
  });
  
  return { ...challenge, questions: processedQuestions };
}
```

## Type System

### Core Types

```typescript
// Question types
type QuestionType = 
  | 'fill_in_blank' 
  | 'matching' 
  | 'circle_shade'
  | 'exact_number'
  | 'nested';

// Processing status
type ProcessingStatus = 
  | 'not_started' 
  | 'uploading' 
  | 'processing' 
  | 'ready_for_review' 
  | 'reviewing' 
  | 'completed';

// Main entities
interface Student {
  id: string;
  name: string;
  currentLevel: string;
  avatarColor: string;
  availableChallenges: Challenge[];
  progress?: StudentProgress;
}

interface Challenge {
  id: string;
  name: string;
  level: string;
  totalQuestions: number;
  currentScore?: number;
  questions: Question[];
  maxPages: number;
}

interface Question {
  id: string;
  number: number;
  type: QuestionType;
  correctAnswer?: string;
  studentAnswer?: string;
  isCorrect?: boolean;
  subQuestions?: SubQuestion[];
  hasNested: boolean;
}
```

## Styling System

### Tailwind Configuration

Custom colors defined:
```javascript
primary: {
  50: '#eff6ff',
  100: '#dbeafe',
  // ... through 900
}
```

### Custom Component Classes

```css
.btn-primary {
  @apply bg-primary-600 hover:bg-primary-700 
         text-white font-medium py-2 px-4 
         rounded-lg transition-colors duration-200 
         disabled:bg-gray-300 disabled:cursor-not-allowed;
}

.btn-secondary {
  @apply bg-white hover:bg-gray-50 
         text-gray-700 font-medium py-2 px-4 
         rounded-lg border border-gray-300 
         transition-colors duration-200;
}

.card {
  @apply bg-white rounded-lg shadow-md p-6;
}

.input {
  @apply border border-gray-300 rounded-lg px-4 py-2 
         focus:outline-none focus:ring-2 
         focus:ring-primary-500 focus:border-transparent;
}
```

## Routing Structure

```typescript
<Routes>
  <Route path="/" 
         element={<Navigate to="/session/session-1" />} />
  
  <Route path="/session/:sessionId" 
         element={<SessionDetailPage />} />
  
  <Route path="/session/:sessionId/upload/:studentId" 
         element={<UploadFlowPage />} />
  
  <Route path="/session/:sessionId/review" 
         element={<ReviewFlowPage />} />
</Routes>
```

## Performance Considerations

### Mock Data Generation
- Challenges generated on-demand
- Random question types for variety
- Configurable AI accuracy (80-85%)

### State Management
- Context API (sufficient for prototype)
- No unnecessary re-renders
- Local state for UI-only data

### Build Optimization
- Vite for fast builds
- TypeScript for type safety
- Tailwind CSS purging unused styles

## Testing Approach (Recommendations)

For production, consider:

1. **Unit Tests**
   - Score calculation functions
   - Answer validation logic
   - Type utilities

2. **Integration Tests**
   - Upload flow
   - Review flow
   - Status transitions

3. **E2E Tests**
   - Complete workflow (upload → process → review)
   - Multiple students
   - Edge cases

## Security Considerations (Production)

Current prototype has NO security. For production:

1. **Authentication/Authorization**
   - Teacher login required
   - Role-based access control
   - Session ownership validation

2. **Data Validation**
   - Validate all inputs
   - Sanitize file uploads
   - Prevent injection attacks

3. **API Security**
   - HTTPS only
   - Rate limiting
   - CSRF protection
   - File upload restrictions

## Scalability Considerations (Production)

For real implementation:

1. **Backend API**
   - RESTful or GraphQL API
   - Database (PostgreSQL/MongoDB)
   - File storage (S3/Cloud Storage)
   - Queue system for AI processing (Redis/RabbitMQ)

2. **AI/ML Service**
   - Separate microservice
   - OCR processing (Tesseract, Google Vision, AWS Textract)
   - Answer extraction models
   - Confidence scoring

3. **Frontend**
   - State management (Redux/Zustand)
   - Caching (React Query/SWR)
   - Progressive image loading
   - Offline support (Service Workers)

4. **Infrastructure**
   - CDN for static assets
   - Load balancing
   - Auto-scaling
   - Monitoring/logging

## Development Workflow

### Local Development
```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run linter
```

### Code Organization
- One component per file
- Co-located styles (Tailwind)
- Shared types in types.ts
- Utilities in mockData.ts

### Naming Conventions
- Components: PascalCase (SessionDetailPage)
- Functions: camelCase (calculateScore)
- Types/Interfaces: PascalCase (Challenge, Student)
- Constants: UPPER_SNAKE_CASE (if any)

## Future Architecture Improvements

1. **Component Library**
   - Extract reusable components
   - Storybook for documentation
   - Design system tokens

2. **State Management**
   - Migrate to Zustand/Redux for complex state
   - Add middleware for logging/debugging
   - Implement optimistic updates

3. **Error Handling**
   - Error boundaries
   - Retry logic
   - User-friendly error messages

4. **Accessibility**
   - ARIA labels
   - Keyboard navigation
   - Screen reader support

5. **Internationalization**
   - i18n setup (react-i18next)
   - Language switcher
   - RTL support

---

**This architecture provides a solid foundation for the AI Examination Flow prototype and can be extended for production use.**
