import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Session, Student, Challenge, StudentProgress } from '../types';
import { mockSession, simulateAIProcessing, calculateScore } from '../mockData';

interface SessionContextType {
  session: Session;
  getStudent: (studentId: string) => Student | undefined;
  updateStudentProgress: (studentId: string, progress: Partial<StudentProgress>) => void;
  getStudentProgress: (studentId: string) => StudentProgress | undefined;
  startAIProcessing: (studentId: string) => void;
  completeReview: (studentId: string, challengeIndex: number, updatedChallenge: Challenge) => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export const SessionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session>(mockSession);

  const getStudent = (studentId: string): Student | undefined => {
    return session.students.find(s => s.id === studentId);
  };

  const getStudentProgress = (studentId: string): StudentProgress | undefined => {
    const student = getStudent(studentId);
    return student?.progress;
  };

  const updateStudentProgress = (studentId: string, progress: Partial<StudentProgress>) => {
    setSession(prev => ({
      ...prev,
      students: prev.students.map(student => {
        if (student.id === studentId) {
          return {
            ...student,
            progress: {
              ...student.progress!,
              ...progress
            }
          };
        }
        return student;
      })
    }));
  };

  const startAIProcessing = (studentId: string) => {
    const student = getStudent(studentId);
    if (!student?.progress) return;

    // Update status to processing
    updateStudentProgress(studentId, { status: 'processing' });

    // Simulate AI processing delay
    setTimeout(() => {
      const processedChallenges = student.progress!.selectedChallenges.map(challenge => 
        simulateAIProcessing(challenge)
      );

      updateStudentProgress(studentId, {
        status: 'ready_for_review',
        selectedChallenges: processedChallenges
      });
    }, 2000);
  };

  const completeReview = (studentId: string, challengeIndex: number, updatedChallenge: Challenge) => {
    const student = getStudent(studentId);
    if (!student?.progress) return;

    const score = calculateScore(updatedChallenge);
    const challengeWithScore = { ...updatedChallenge, currentScore: score };

    const updatedChallenges = [...student.progress.selectedChallenges];
    updatedChallenges[challengeIndex] = challengeWithScore;

    const newReviewedCount = student.progress.reviewedChallenges + 1;
    const allReviewed = newReviewedCount >= updatedChallenges.length;

    updateStudentProgress(studentId, {
      selectedChallenges: updatedChallenges,
      reviewedChallenges: newReviewedCount,
      status: allReviewed ? 'completed' : 'reviewing',
      currentChallengeIndex: allReviewed ? challengeIndex : challengeIndex + 1
    });
  };

  return (
    <SessionContext.Provider value={{
      session,
      getStudent,
      updateStudentProgress,
      getStudentProgress,
      startAIProcessing,
      completeReview
    }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within SessionProvider');
  }
  return context;
};
