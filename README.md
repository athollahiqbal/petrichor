# AI Examination Flow Prototype

A modern web application prototype for AI-powered examination scoring in Kumon-like math drilling services. This system streamlines the teacher's examination workflow by using AI to extract student answers from uploaded images and automatically matching them against correct answers.

## 🎯 Overview

This prototype demonstrates a complete examination flow where:
- **Teachers** can manage student sessions and upload answer sheets
- **AI** processes uploaded images to extract student answers (simulated)
- **Teachers** review and verify AI-extracted answers before final submission
- **System** calculates scores with support for nested questions (proration)

## ✨ Key Features

### 1. Session Management
- View all students in a session with their current status
- Real-time status tracking (Not Started → Uploading → Processing → Ready for Review → Completed)
- Summary dashboard showing overall progress

### 2. Upload Flow
- **Step 1: Challenge Selection**
  - Select challenges completed by the student
  - Only shows challenges with score < 100 or not yet attempted
  - Clear visual indication of selected challenges

- **Step 2: Image Upload**
  - Upload/capture multiple images per challenge (up to 5 pages)
  - Progress tracking through challenges
  - Visual preview of uploaded images
  - Easy image management (add/remove)

- **Step 3: AI Processing**
  - Background processing simulation
  - Automatic navigation back to session after processing starts

### 3. Review Flow
- Side-by-side comparison of student answers vs correct answers
- Visual indicators for correct/incorrect answers
- Edit functionality to correct misread answers
- Support for nested questions (e.g., 1a, 1b, 1c, 1d)
- Real-time score calculation
- Progress tracking across students and challenges

### 4. Scoring System
- **Proration for nested questions**: 
  - Example: Question 3 has 4 sub-questions (a, b, c, d)
  - If 3 out of 4 are correct: Question 3 score = 3/4 = 0.75
  - Final score = (Q1 + Q2 + 0.75 + Q4 + Q5) / 5 × 100
- **Correct/Incorrect counting**: A nested question is marked incorrect if any sub-answer is wrong
- Automatic score calculation after each edit

### 5. Question Types Supported
- Fill in the blank / Short answer
- Exact number responses
- Matching questions
- Circle/Shade questions
- Nested questions (questions with sub-parts)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
/workspace
├── src/
│   ├── pages/
│   │   ├── SessionDetailPage.tsx    # Main session view with student list
│   │   ├── UploadFlowPage.tsx       # Challenge selection & image upload
│   │   └── ReviewFlowPage.tsx       # Answer review & scoring
│   ├── context/
│   │   └── SessionContext.tsx       # Global state management
│   ├── types.ts                      # TypeScript type definitions
│   ├── mockData.ts                   # Mock data & AI simulation
│   ├── App.tsx                       # Main app with routing
│   ├── main.tsx                      # Entry point
│   └── index.css                     # Global styles with Tailwind
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎨 Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Context API

## 📋 User Flow

### Teacher Workflow

1. **Open Session Detail**
   - View list of all students
   - See processing status for each student
   - Access summary dashboard

2. **Upload Process** (per student)
   - Click "Upload" button for a student
   - Select challenges completed in the session
   - Upload images for each challenge (up to 5 pages per challenge)
   - AI processing starts automatically

3. **Review Process**
   - Click "Review Answers" when students are ready
   - Review AI-extracted answers for each challenge
   - Edit any misread answers
   - Submit each challenge to save the score
   - Continue through all students and challenges

4. **Completion**
   - View final results in session detail
   - All scores are automatically saved

## 🔄 Processing Statuses

| Status | Description | Teacher Action |
|--------|-------------|----------------|
| **Not Started** | No uploads yet | Click "Upload" to begin |
| **Uploading** | Teacher is uploading images | Continue upload process |
| **Processing** | AI is analyzing answers | Wait (2-3 seconds) |
| **Ready for Review** | AI processing complete | Click "Review Answers" |
| **Reviewing** | Teacher is reviewing | Continue review process |
| **Completed** | All challenges reviewed | View final results |

## 🧮 Scoring Rules

### Standard Questions
- Each question worth 1 point
- Correct = 1, Incorrect = 0

### Nested Questions (with sub-parts)
- Scored using proration
- Example: Question with 4 sub-parts (a, b, c, d)
  - 3 correct, 1 incorrect = 3/4 = 0.75 points
  - All correct = 4/4 = 1.0 points
  - All incorrect = 0/4 = 0.0 points

### Final Score Calculation
```
Score = (Sum of all question points / Total questions) × 100
```

### Display Rules
- In correct/incorrect count: A nested question counts as incorrect if ANY sub-part is wrong
- In score calculation: Nested questions use proration

## 🎯 Edge Cases Handled

1. **Missing AI Readings**: Empty answers can be filled manually by teacher
2. **Misread Answers**: Teachers can edit any answer during review
3. **Question Count Mismatch**: If AI reads fewer questions than expected, missing ones are treated as empty
4. **Maximum Pages**: System enforces page limits per challenge
5. **Sequential Review**: Forces teachers to review each challenge to ensure awareness

## 🔮 Future Enhancements (Not in Prototype)

- Real AI/ML model integration for OCR and answer extraction
- Image preprocessing and enhancement
- Batch upload for multiple students
- Advanced analytics and reporting
- Export functionality (PDF, Excel)
- Mobile app for image capture
- Offline support
- Multi-language support

## 📝 Notes for Development

### Mock Data
- Currently uses simulated AI processing with 85% accuracy
- Processing delay set to 2 seconds for demo purposes
- 6 mock students with varying levels and challenges

### Customization
- Colors can be modified in `tailwind.config.js`
- Mock data can be adjusted in `src/mockData.ts`
- AI accuracy simulation can be tuned in `simulateAIProcessing` function

## 🐛 Known Limitations (Prototype)

- No backend integration (all data stored in React state)
- No real image processing or OCR
- No persistence (refresh loses all progress)
- No authentication/authorization
- Limited to single session at a time

## 📄 License

This is a prototype for demonstration purposes.

---

**Built with ❤️ using React + TypeScript + Tailwind CSS**
