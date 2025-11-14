# AI Examination Flow - Detailed Process Documentation

## Overview

This document provides a detailed explanation of the AI examination flow process, covering all user interactions and system behaviors.

## Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                          SESSION DETAIL PAGE                        │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Session: Mathematics Session - Class 5A                       │  │
│  │  Date: November 14, 2025                                      │  │
│  ├───────────────────────────────────────────────────────────────┤  │
│  │  Summary Dashboard:                                           │  │
│  │  • Total Students: 6                                          │  │
│  │  • Completed: 0                                               │  │
│  │  • Processing: 0                                              │  │
│  │  • Ready for Review: 0                                        │  │
│  ├───────────────────────────────────────────────────────────────┤  │
│  │  Student List:                                                │  │
│  │  ┌─────────────────────────────────────────────────────────┐  │  │
│  │  │ Ahmad Zaki (Level 2A)            [Not Started] [Upload]  │  │  │
│  │  │ Siti Nurhaliza (Level 3B)        [Not Started] [Upload]  │  │  │
│  │  │ Budi Santoso (Level 2A)          [Not Started] [Upload]  │  │  │
│  │  │ ... (more students)                                       │  │  │
│  │  └─────────────────────────────────────────────────────────┘  │  │
│  │                                                               │  │
│  │  [Review Answers] (disabled until students are ready)        │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ Click [Upload] for a student
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    UPLOAD FLOW - STEP 1: SELECT CHALLENGES          │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Student: Ahmad Zaki (Level 2A)                               │  │
│  ├───────────────────────────────────────────────────────────────┤  │
│  │  Select challenges completed in this session:                 │  │
│  │                                                               │  │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐                 │  │
│  │  │Challenge 1│  │Challenge 2│  │Challenge 3│                 │  │
│  │  │5 questions│  │5 questions│  │5 questions│                 │  │
│  │  │Up to 3 pgs│  │Up to 4 pgs│  │Up to 5 pgs│                 │  │
│  │  │Score: -   │  │Score: 85% │  │Score: -   │                 │  │
│  │  │    ☐      │  │    ☑      │  │    ☑      │                 │  │
│  │  └───────────┘  └───────────┘  └───────────┘                 │  │
│  │                                                               │  │
│  │  (Only shows challenges with score < 100 or not attempted)   │  │
│  │                                                               │  │
│  │  2 challenge(s) selected               [Next: Upload Images]  │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ Click [Next]
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    UPLOAD FLOW - STEP 2: UPLOAD IMAGES              │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Student: Ahmad Zaki (Level 2A)                               │  │
│  │  Upload Images - Challenge 2      Challenge 1 of 2            │  │
│  ├───────────────────────────────────────────────────────────────┤  │
│  │  Upload or capture images (Max 4 pages for this challenge)   │  │
│  │                                                               │  │
│  │  ┌───────────────────────────────────────────────────────┐   │  │
│  │  │     📷  📤                                             │   │  │
│  │  │  Click to upload or capture images                    │   │  │
│  │  │  0 of 4 pages uploaded                                │   │  │
│  │  └───────────────────────────────────────────────────────┘   │  │
│  │                                                               │  │
│  │  After uploading:                                             │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐                      │  │
│  │  │ Image 1  │ │ Image 2  │ │ Image 3  │                      │  │
│  │  │  [X]     │ │  [X]     │ │  [X]     │  (remove button)    │  │
│  │  └──────────┘ └──────────┘ └──────────┘                      │  │
│  │                                                               │  │
│  │  Images uploaded successfully          [Next Challenge]       │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ After uploading all challenges
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    UPLOAD FLOW - STEP 3: AI PROCESSING              │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    ⟳ (spinning loader)                        │  │
│  │                                                               │  │
│  │              AI Processing Started                            │  │
│  │                                                               │  │
│  │  The AI is now analyzing Ahmad Zaki's answers.               │  │
│  │  This may take a few moments.                                │  │
│  │                                                               │  │
│  │  You will be redirected to the session page automatically... │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ Automatic redirect after 2s
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    BACK TO SESSION DETAIL PAGE                      │
│  Student List (Updated):                                            │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │ Ahmad Zaki (Level 2A)        [Processing...] (disabled)      │    │
│  │ Siti Nurhaliza (Level 3B)    [Not Started] [Upload]          │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                     │
│  (Teacher can now upload for other students)                       │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ After AI processing completes (2s)
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    SESSION DETAIL PAGE (UPDATED)                    │
│  Student List:                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │ Ahmad Zaki (Level 2A)        [Ready for Review] [View]       │    │
│  │ Siti Nurhaliza (Level 3B)    [Processing...] (disabled)      │    │
│  │ Budi Santoso (Level 2A)      [Not Started] [Upload]          │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                     │
│  [Review Answers] (now enabled) ← Click to start review            │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ Click [Review Answers]
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        REVIEW FLOW PAGE                             │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Student: Ahmad Zaki (Level 2A)                               │  │
│  │  Challenge 1 of 2 • Challenge 2                               │  │
│  │                                    Predicted Score: 95%        │  │
│  │                                    4 correct • 1 incorrect     │  │
│  ├───────────────────────────────────────────────────────────────┤  │
│  │  Review Progress: ████████░░ 0/2 challenges reviewed          │  │
│  ├───────────────────────────────────────────────────────────────┤  │
│  │  Instructions:                                                │  │
│  │  • Verify that the AI has correctly read answers              │  │
│  │  • Click edit icon to correct any misread answers            │  │
│  │  • Submit to save and move to next challenge                 │  │
│  ├───────────────────────────────────────────────────────────────┤  │
│  │  Review Answers:                                              │  │
│  │                                                               │  │
│  │  ┌─────────────────────────────────────────────────────┐      │  │
│  │  │ Question 1 (fill_in_blank)                     ✓     │      │  │
│  │  │ Student Answer: 42      ✎  │ Correct Answer: 42     │      │  │
│  │  └─────────────────────────────────────────────────────┘      │  │
│  │                                                               │  │
│  │  ┌─────────────────────────────────────────────────────┐      │  │
│  │  │ Question 2 (exact_number)                      ✗     │      │  │
│  │  │ Student Answer: 17      ✎  │ Correct Answer: 18     │      │  │
│  │  └─────────────────────────────────────────────────────┘      │  │
│  │                                                               │  │
│  │  ┌─────────────────────────────────────────────────────┐      │  │
│  │  │ Question 3 (nested)                            ✓     │      │  │
│  │  │   3a. Student: 42  ✎  │ Correct: 42            ✓     │      │  │
│  │  │   3b. Student: 18  ✎  │ Correct: 18            ✓     │      │  │
│  │  │   3c. Student: 25  ✎  │ Correct: 25            ✓     │      │  │
│  │  │   3d. Student: 67  ✎  │ Correct: 67            ✓     │      │  │
│  │  └─────────────────────────────────────────────────────┘      │  │
│  │                                                               │  │
│  │  ... (more questions)                                         │  │
│  │                                                               │  │
│  │  Final Score: 95%                                             │  │
│  │  4 correct, 1 incorrect out of 5 questions                   │  │
│  │                                        [Submit & Continue] →   │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ Click [Submit]
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│               REVIEW FLOW - NEXT CHALLENGE                          │
│  Now showing Challenge 3 (Challenge 2 of 2)                         │
│  (Same review interface)                                            │
│                                                                     │
│  After reviewing all challenges for Ahmad Zaki:                     │
│  → Automatically moves to next student (Siti Nurhaliza)             │
│                                                                     │
│  After reviewing all students:                                      │
│  → Redirects back to Session Detail Page                            │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ All reviews completed
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    SESSION DETAIL PAGE (FINAL)                      │
│  Summary Dashboard:                                                 │
│  • Total Students: 6                                                │
│  • Completed: 6 ✓                                                   │
│  • Processing: 0                                                    │
│  • Ready for Review: 0                                              │
│                                                                     │
│  ✓ All Students Completed!                                          │
│    All examination reviews have been completed for this session.    │
│                                                                     │
│  Student List:                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │ Ahmad Zaki (Level 2A)        [Completed] ✓ [View]            │    │
│  │ Siti Nurhaliza (Level 3B)    [Completed] ✓ [View]            │    │
│  │ Budi Santoso (Level 2A)      [Completed] ✓ [View]            │    │
│  │ ... (all students completed)                                 │    │
│  └─────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

## Detailed Process Steps

### Phase 1: Upload Preparation

**Step 1: Open Session Detail**
- Teacher opens session detail page
- Views list of all students with their current levels
- Sees summary dashboard with overall statistics

**Step 2: Start Upload for Student**
- Teacher clicks "Upload" button for first student
- System navigates to upload flow page
- Student information is displayed prominently

### Phase 2: Challenge Selection

**Step 3: Select Challenges**
- System shows only eligible challenges:
  - Challenges with score < 100
  - Challenges not yet attempted (no score)
- Teacher checks/unchecks challenges completed in session
- Each challenge shows:
  - Challenge name and number
  - Number of questions
  - Maximum pages allowed
  - Current score (if any)
- Teacher clicks "Next" to proceed

### Phase 3: Image Upload

**Step 4-8: Upload Images per Challenge**
- For each selected challenge:
  - System shows challenge name and progress (e.g., "Challenge 1 of 3")
  - Teacher can upload/capture multiple images
  - Maximum pages enforced per challenge
  - Image preview shown with delete option
  - Teacher clicks "Next Challenge" to proceed
- After last challenge: Button changes to "Start AI Processing"

### Phase 4: AI Processing

**Step 9: Background Processing**
- System shows processing screen
- Uploads are simulated to backend
- AI processing starts (2-3 seconds in prototype)
- Automatic redirect to session page
- Teacher can now upload for other students

**Step 10: Return to Session**
- Student status updated to "Processing"
- Upload button disabled during processing
- After processing: Status changes to "Ready for Review"

### Phase 5: Review Process

**Step 11: Start Review**
- When at least one student is ready for review
- "Review Answers" button becomes enabled
- Teacher clicks to start review process

**Step 12-13: Review Challenges**
- System starts with first student, first challenge
- Shows:
  - Student info and challenge info
  - Progress bar for review
  - Predicted score
  - All questions with answers side-by-side
- For each question:
  - Student answer (AI-extracted)
  - Correct answer
  - Visual indicator (✓ or ✗)
  - Edit button to correct misreads
- Special handling for nested questions:
  - Shows all sub-questions (a, b, c, d)
  - Each sub-question has its own answer comparison
  - Overall question marked correct only if ALL sub-answers correct

**Step 14: Edit Answers (if needed)**
- Teacher clicks edit icon next to any answer
- Input field appears with current value
- Teacher modifies answer
- Clicks checkmark to save
- Score recalculates automatically

**Step 15: Submit Challenge**
- Teacher clicks "Submit & Continue"
- Score is saved to system
- Moves to next challenge automatically

**Step 16: Continue to Next Student**
- After completing all challenges for a student
- System automatically moves to next student's first challenge
- Progress is maintained

### Phase 6: Completion

**Final Step: Session Complete**
- All students reviewed
- Session detail page shows all completed
- Success message displayed
- Teachers can view individual results by clicking "View" button

## Scoring Calculation Examples

### Example 1: Standard Questions Only

Challenge has 5 questions, all standard:
```
Q1: Correct   = 1 point
Q2: Correct   = 1 point
Q3: Incorrect = 0 points
Q4: Correct   = 1 point
Q5: Correct   = 1 point

Total = (1 + 1 + 0 + 1 + 1) / 5 × 100 = 80%

Display: 4 correct, 1 incorrect
```

### Example 2: With Nested Question

Challenge has 5 questions (Q3 has 4 sub-parts):
```
Q1: Correct                    = 1 point
Q2: Correct                    = 1 point
Q3: Nested (3 of 4 correct)    = 0.75 points
Q4: Correct                    = 1 point
Q5: Incorrect                  = 0 points

Total = (1 + 1 + 0.75 + 1 + 0) / 5 × 100 = 75.5% → 76%

Display: 3 correct, 2 incorrect
(Q3 counts as incorrect because not all sub-parts are correct)
```

### Example 3: Multiple Nested Questions

Challenge has 5 questions (Q2 and Q4 have sub-parts):
```
Q1: Correct                    = 1 point
Q2: Nested (4 of 4 correct)    = 1.0 points
Q3: Correct                    = 1 point
Q4: Nested (2 of 3 correct)    = 0.67 points
Q5: Correct                    = 1 point

Total = (1 + 1 + 1 + 0.67 + 1) / 5 × 100 = 93.4% → 93%

Display: 4 correct, 1 incorrect
(Q4 counts as incorrect)
```

## Edge Cases

### Case 1: Empty Student Answer
- AI didn't read any answer (empty/blank)
- Displayed as "(empty)"
- Teacher can fill in manually during review
- Counts as incorrect if left empty

### Case 2: AI Misread Answer
- AI extracted wrong value
- Teacher notices during review
- Clicks edit button to correct
- Score recalculates immediately
- Teacher submits corrected version

### Case 3: Question Count Mismatch
- Challenge should have 5 questions
- AI only extracted 3 questions
- Missing 2 questions shown as empty
- Teacher can fill in manually
- Or accept as incorrect/empty

### Case 4: Maximum Pages Reached
- Challenge allows max 3 pages
- After uploading 3 images
- Upload button becomes disabled
- Clear indication shown to teacher
- Teacher can delete images to add different ones

### Case 5: Sequential Review Enforcement
- Teacher must review challenges in order
- Can't skip challenges
- Ensures teacher awareness of all results
- System enforces submission before moving on

## Status Transition Diagram

```
not_started
    ↓ (Click Upload)
uploading
    ↓ (Upload images)
processing
    ↓ (AI processing complete)
ready_for_review
    ↓ (Click Review)
reviewing
    ↓ (Submit all challenges)
completed
```

## Key Design Decisions

1. **Sequential Review**: Teachers must review each challenge to ensure they're aware of all results
2. **Edit Capability**: Teachers can correct AI mistakes at review time
3. **Proration Scoring**: Nested questions scored proportionally for fairness
4. **Status Tracking**: Clear visual feedback at every stage
5. **One-way Flow**: Can't go backwards to prevent confusion
6. **Automatic Progression**: Reduces clicks and cognitive load
7. **Visual Indicators**: Green/red colors for quick assessment
8. **Progress Bars**: Always show where you are in the process

## Performance Considerations

- **AI Processing Time**: Simulated at 2 seconds (real system may take 10-30 seconds)
- **Image Upload**: Multiple images can be selected at once
- **Real-time Updates**: Score recalculates immediately on edits
- **Navigation**: Automatic progression reduces wait time
- **Feedback**: Always show loading/processing states

---

This documentation covers the complete flow from start to finish, including all edge cases and special scenarios.
