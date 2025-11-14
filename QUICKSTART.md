# Quick Start Guide

Get the AI Examination Flow prototype up and running in minutes!

## Prerequisites

Ensure you have:
- Node.js 18 or higher
- npm (comes with Node.js)

## Installation & Running

```bash
# 1. Install dependencies (if not already done)
npm install

# 2. Start the development server
npm run dev

# 3. Open your browser
# Navigate to: http://localhost:3000
```

The application will start on port 3000 by default.

## Quick Demo Walkthrough

### 1. Session Overview
When you open the app, you'll see:
- Session name: "Mathematics Session - Class 5A"
- 6 mock students ready for examination
- Summary dashboard showing statistics

### 2. Upload Flow (Try with First Student)

**Step A: Click "Upload" for "Ahmad Zaki"**
- You'll see his available challenges
- Select 2-3 challenges (those with score < 100 or empty)
- Click "Next: Upload Images"

**Step B: Upload Images**
- Click the upload area or drag images
- You can use any image files for demo purposes
- Upload 2-3 images per challenge
- Click "Next Challenge" after each
- After last challenge, click "Start AI Processing"

**Step C: Wait for Processing**
- AI processing takes ~2 seconds (simulated)
- You'll be redirected back to session page automatically

### 3. Upload More Students (Optional)

Repeat the upload process for 1-2 more students to see the flow with multiple students.

### 4. Review Flow

**Step A: Click "Review Answers"**
- Button becomes enabled once at least one student is processed
- Review flow starts with first ready student

**Step B: Review Answers**
- See AI-extracted answers next to correct answers
- Green = correct, Red = incorrect
- Notice nested questions (e.g., 3a, 3b, 3c, 3d)
- Click the edit icon (✎) to correct any misread answer
- Score updates in real-time

**Step C: Submit**
- Click "Submit & Continue"
- Moves to next challenge automatically
- After all challenges, moves to next student
- After all students, returns to session page

### 5. View Results

Back at the session page, you'll see:
- All reviewed students marked as "Completed"
- Summary showing completion statistics
- Click "View" on any student to see their upload flow

## Key Features to Explore

### Scoring System
- Look for challenges with nested questions (appear every 3rd challenge)
- Example: Question 3 with sub-parts (a, b, c, d)
- If 3 out of 4 are correct: Score = 3/4 = 0.75 for that question
- Total score uses proration

### Edit Functionality
During review:
1. Click any edit icon (✎)
2. Modify the answer
3. Click the checkmark (✓)
4. Watch the score update automatically

### Status Tracking
Watch how student status changes:
- **Not Started** → **Uploading** → **Processing** → **Ready for Review** → **Reviewing** → **Completed**

### Multiple Question Types
The mock data includes:
- Fill in the blank
- Exact number
- Circle/Shade
- Matching
- Nested questions (with sub-parts)

## Tips for Demo

1. **Fast Path**: 
   - Upload for 1-2 students only
   - Select 2 challenges each
   - Upload 2 images per challenge
   - Review immediately

2. **Full Experience**:
   - Upload for all 6 students
   - Select 3-4 challenges each
   - Upload maximum pages
   - Review all students

3. **Focus on Features**:
   - **Scoring**: Look for nested questions (every 3rd challenge)
   - **Editing**: Try correcting some wrong answers
   - **Navigation**: Notice automatic progression
   - **Status**: Watch status changes in real-time

## Troubleshooting

### Port Already in Use
If port 3000 is busy:
```bash
# Edit vite.config.ts and change the port
# Or kill the process using port 3000
```

### Build Errors
If you see TypeScript errors:
```bash
npm run build
# This will show any compilation errors
```

### Missing Dependencies
If modules are missing:
```bash
rm -rf node_modules package-lock.json
npm install
```

## What to Look For

### UI/UX Elements
- Modern, clean design
- Smooth transitions
- Clear visual feedback
- Intuitive navigation
- Responsive layout

### Flow Logic
- Sequential progression
- Status tracking
- Error prevention
- Automatic navigation
- Real-time updates

### Scoring Logic
- Proration for nested questions
- Correct/incorrect counting rules
- Real-time score calculation
- Edit and recalculate

## Next Steps

After exploring the prototype:
1. Review the README.md for full documentation
2. Check FLOW_DOCUMENTATION.md for detailed process flows
3. Examine the code in `src/` directory
4. Customize mock data in `src/mockData.ts`

## Production Build

To create a production build:
```bash
npm run build
npm run preview
```

This creates optimized files in the `dist/` folder.

---

**Enjoy exploring the AI Examination Flow prototype! 🚀**
