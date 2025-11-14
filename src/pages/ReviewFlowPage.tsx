import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useSession } from '../context/SessionContext';
import { Challenge } from '../types';
import { ArrowLeft, Check, X, ChevronRight, AlertCircle, Edit2 } from 'lucide-react';
import { calculateScore, getCorrectIncorrectCount } from '../mockData';

const ReviewFlowPage: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { session, getStudent, completeReview, updateStudentProgress } = useSession();
  
  // Find students ready for review
  const studentsToReview = session.students.filter(s => 
    s.progress?.status === 'ready_for_review' || s.progress?.status === 'reviewing'
  );

  const initialStudentId = location.state?.studentId || studentsToReview[0]?.id;
  const [currentStudentIndex, setCurrentStudentIndex] = useState(
    studentsToReview.findIndex(s => s.id === initialStudentId)
  );
  
  const currentStudent = studentsToReview[currentStudentIndex];
  const student = getStudent(currentStudent?.id);
  
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(
    student?.progress?.currentChallengeIndex || 0
  );
  const [editedChallenge, setEditedChallenge] = useState<Challenge | null>(null);
  const [editingAnswer, setEditingAnswer] = useState<{ questionId: string; subId?: string } | null>(null);
  const [tempAnswer, setTempAnswer] = useState('');

  useEffect(() => {
    if (student?.progress) {
      setCurrentChallengeIndex(student.progress.currentChallengeIndex);
      const challenge = student.progress.selectedChallenges[student.progress.currentChallengeIndex];
      if (challenge) {
        setEditedChallenge(JSON.parse(JSON.stringify(challenge)));
      }
    }
  }, [student, currentStudentIndex]);

  useEffect(() => {
    // Update student status to "reviewing" if it's "ready_for_review"
    if (student?.progress?.status === 'ready_for_review') {
      updateStudentProgress(student.id, { status: 'reviewing' });
    }
  }, [student]);

  if (!currentStudent || !student?.progress || !editedChallenge) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <AlertCircle size={48} className="text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">No Reviews Available</h2>
          <p className="text-gray-600 mb-6">There are no students ready for review at the moment.</p>
          <button
            onClick={() => navigate(`/session/${sessionId}`)}
            className="btn-primary"
          >
            Back to Session
          </button>
        </div>
      </div>
    );
  }

  const startEditingAnswer = (questionId: string, currentAnswer: string, subId?: string) => {
    setEditingAnswer({ questionId, subId });
    setTempAnswer(currentAnswer || '');
  };

  const saveEditedAnswer = () => {
    if (!editingAnswer) return;

    const updatedChallenge = { ...editedChallenge };
    const question = updatedChallenge.questions.find(q => q.id === editingAnswer.questionId);
    
    if (question) {
      if (editingAnswer.subId && question.subQuestions) {
        const subQuestion = question.subQuestions.find(sq => sq.id === editingAnswer.subId);
        if (subQuestion) {
          subQuestion.studentAnswer = tempAnswer;
          subQuestion.isCorrect = tempAnswer === subQuestion.correctAnswer;
        }
      } else {
        question.studentAnswer = tempAnswer;
        question.isCorrect = tempAnswer === question.correctAnswer;
      }
    }

    setEditedChallenge(updatedChallenge);
    setEditingAnswer(null);
    setTempAnswer('');
  };

  const handleSubmitChallenge = () => {
    completeReview(student.id, currentChallengeIndex, editedChallenge);
    
    // Check if there are more challenges for this student
    if (currentChallengeIndex < student.progress!.selectedChallenges.length - 1) {
      const nextChallengeIndex = currentChallengeIndex + 1;
      setCurrentChallengeIndex(nextChallengeIndex);
      const nextChallenge = student.progress!.selectedChallenges[nextChallengeIndex];
      setEditedChallenge(JSON.parse(JSON.stringify(nextChallenge)));
    } else {
      // Move to next student
      if (currentStudentIndex < studentsToReview.length - 1) {
        setCurrentStudentIndex(currentStudentIndex + 1);
        setCurrentChallengeIndex(0);
      } else {
        // All done
        navigate(`/session/${sessionId}`);
      }
    }
  };

  const score = calculateScore(editedChallenge);
  const { correct, incorrect } = getCorrectIncorrectCount(editedChallenge);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => navigate(`/session/${sessionId}`)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft size={20} />
            Back to Session
          </button>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold text-2xl"
                style={{ backgroundColor: student.avatarColor }}
              >
                {student.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{student.name}</h1>
                <p className="text-sm text-gray-600">
                  Challenge {currentChallengeIndex + 1} of {student.progress!.selectedChallenges.length} • {editedChallenge.name}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm text-gray-600 mb-1">Predicted Score</div>
              <div className="text-3xl font-bold text-primary-600">{score}%</div>
              <div className="text-sm text-gray-600 mt-1">
                <span className="text-green-600 font-medium">{correct} correct</span>
                {' • '}
                <span className="text-red-600 font-medium">{incorrect} incorrect</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Review Progress</span>
            <span className="text-sm text-gray-600">
              Student {currentStudentIndex + 1} of {studentsToReview.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-primary-600 h-3 rounded-full transition-all"
              style={{ 
                width: `${((student.progress!.reviewedChallenges / student.progress!.selectedChallenges.length) * 100)}%` 
              }}
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
            <div className="text-sm text-blue-900">
              <p className="font-semibold mb-1">Review Instructions:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Verify that the AI has correctly read the student's answers</li>
                <li>Click the edit icon to correct any misread answers</li>
                <li>For nested questions (a, b, c, d), a question is marked incorrect if any sub-answer is wrong</li>
                <li>Submit the challenge to save the score and move to the next challenge</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Questions Review */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Answers</h2>
          
          <div className="space-y-6">
            {editedChallenge.questions.map((question) => (
              <div 
                key={question.id} 
                className={`border-2 rounded-lg p-4 ${
                  question.hasNested 
                    ? question.subQuestions?.every(sq => sq.isCorrect) 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-red-200 bg-red-50'
                    : question.isCorrect 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-red-200 bg-red-50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Question {question.number}
                    <span className="ml-2 text-sm font-normal text-gray-600">
                      ({question.type.replace(/_/g, ' ')})
                    </span>
                  </h3>
                  {question.hasNested ? (
                    question.subQuestions?.every(sq => sq.isCorrect) ? (
                      <Check className="text-green-600" size={24} />
                    ) : (
                      <X className="text-red-600" size={24} />
                    )
                  ) : (
                    question.isCorrect ? (
                      <Check className="text-green-600" size={24} />
                    ) : (
                      <X className="text-red-600" size={24} />
                    )
                  )}
                </div>

                {question.hasNested && question.subQuestions ? (
                  <div className="space-y-3 ml-4">
                    {question.subQuestions.map((subQ) => (
                      <div key={subQ.id} className="flex items-center gap-4">
                        <div className="flex-1 grid grid-cols-3 gap-4 items-center">
                          <div className="font-medium text-gray-700">
                            {question.number}{subQ.label}.
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 mb-1">Student Answer:</div>
                            {editingAnswer?.questionId === question.id && editingAnswer?.subId === subQ.id ? (
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={tempAnswer}
                                  onChange={(e) => setTempAnswer(e.target.value)}
                                  className="input flex-1"
                                  autoFocus
                                />
                                <button onClick={saveEditedAnswer} className="btn-success px-3">
                                  <Check size={16} />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span className={`font-semibold ${subQ.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                                  {subQ.studentAnswer || '(empty)'}
                                </span>
                                <button
                                  onClick={() => startEditingAnswer(question.id, subQ.studentAnswer || '', subQ.id)}
                                  className="text-gray-500 hover:text-gray-700"
                                >
                                  <Edit2 size={16} />
                                </button>
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 mb-1">Correct Answer:</div>
                            <span className="font-semibold text-gray-900">{subQ.correctAnswer}</span>
                          </div>
                        </div>
                        {subQ.isCorrect ? (
                          <Check className="text-green-600 flex-shrink-0" size={20} />
                        ) : (
                          <X className="text-red-600 flex-shrink-0" size={20} />
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-sm text-gray-600 mb-2">Student Answer:</div>
                      {editingAnswer?.questionId === question.id && !editingAnswer?.subId ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={tempAnswer}
                            onChange={(e) => setTempAnswer(e.target.value)}
                            className="input flex-1"
                            autoFocus
                          />
                          <button onClick={saveEditedAnswer} className="btn-success px-3">
                            <Check size={16} />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className={`text-lg font-semibold ${question.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                            {question.studentAnswer || '(empty)'}
                          </span>
                          <button
                            onClick={() => startEditingAnswer(question.id, question.studentAnswer || '')}
                            className="text-gray-500 hover:text-gray-700"
                          >
                            <Edit2 size={18} />
                          </button>
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-2">Correct Answer:</div>
                      <span className="text-lg font-semibold text-gray-900">{question.correctAnswer}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="mt-8 pt-6 border-t flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-gray-900">Final Score: {score}%</p>
              <p className="text-sm text-gray-600">
                {correct} correct, {incorrect} incorrect out of {editedChallenge.questions.length} questions
              </p>
            </div>
            <button
              onClick={handleSubmitChallenge}
              className="btn-primary flex items-center gap-2 px-8 py-3 text-lg"
            >
              Submit & Continue
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewFlowPage;
