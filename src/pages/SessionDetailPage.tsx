import { useParams, useNavigate } from 'react-router-dom';
import { useSession } from '../context/SessionContext';
import { Upload, CheckCircle, Clock, AlertCircle, Eye } from 'lucide-react';
import { ProcessingStatus } from '../types';

const StatusBadge: React.FC<{ status: ProcessingStatus }> = ({ status }) => {
  const configs = {
    not_started: { color: 'bg-gray-100 text-gray-700', icon: Clock, text: 'Not Started' },
    uploading: { color: 'bg-blue-100 text-blue-700', icon: Upload, text: 'Uploading' },
    processing: { color: 'bg-yellow-100 text-yellow-700', icon: Clock, text: 'Processing' },
    ready_for_review: { color: 'bg-purple-100 text-purple-700', icon: AlertCircle, text: 'Ready for Review' },
    reviewing: { color: 'bg-orange-100 text-orange-700', icon: Eye, text: 'Reviewing' },
    completed: { color: 'bg-green-100 text-green-700', icon: CheckCircle, text: 'Completed' }
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
      <Icon size={16} />
      {config.text}
    </span>
  );
};

const SessionDetailPage: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { session } = useSession();

  const handleUploadClick = (studentId: string) => {
    navigate(`/session/${sessionId}/upload/${studentId}`);
  };

  const handleReviewClick = () => {
    // Find first student that's ready for review
    const studentToReview = session.students.find(s => 
      s.progress?.status === 'ready_for_review' || s.progress?.status === 'reviewing'
    );
    
    if (studentToReview) {
      navigate(`/session/${sessionId}/review`, { 
        state: { studentId: studentToReview.id } 
      });
    }
  };

  const canStartReview = session.students.some(s => 
    s.progress?.status === 'ready_for_review' || s.progress?.status === 'reviewing'
  );

  const allCompleted = session.students.every(s => s.progress?.status === 'completed');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{session.name}</h1>
              <p className="mt-1 text-sm text-gray-500">
                Session Date: {new Date(session.date).toLocaleDateString('id-ID', { 
                  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                })}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleReviewClick}
                disabled={!canStartReview}
                className="btn-primary flex items-center gap-2"
              >
                <Eye size={20} />
                Review Answers
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-gray-900">{session.students.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Upload className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-green-600">
                  {session.students.filter(s => s.progress?.status === 'completed').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Processing</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {session.students.filter(s => s.progress?.status === 'processing').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ready for Review</p>
                <p className="text-3xl font-bold text-purple-600">
                  {session.students.filter(s => s.progress?.status === 'ready_for_review' || s.progress?.status === 'reviewing').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Eye className="text-purple-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {allCompleted && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-green-600" size={24} />
              <div>
                <h3 className="font-semibold text-green-900">All Students Completed!</h3>
                <p className="text-sm text-green-700">All examination reviews have been completed for this session.</p>
              </div>
            </div>
          </div>
        )}

        {/* Students List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Students List</h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {session.students.map((student) => {
              const progress = student.progress;
              const status = progress?.status || 'not_started';
              
              return (
                <div key={student.id} className="px-6 py-5 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg"
                        style={{ backgroundColor: student.avatarColor }}
                      >
                        {student.name.charAt(0)}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">{student.name}</h3>
                        <div className="flex items-center gap-4 mt-1">
                          <p className="text-sm text-gray-600">Level: {student.currentLevel}</p>
                          {progress && (
                            <p className="text-sm text-gray-600">
                              Challenges: {progress.selectedChallenges.length} selected
                              {progress.reviewedChallenges > 0 && ` • ${progress.reviewedChallenges} reviewed`}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <StatusBadge status={status} />
                      
                      <button
                        onClick={() => handleUploadClick(student.id)}
                        className={`${
                          status === 'completed' 
                            ? 'btn-secondary' 
                            : 'btn-primary'
                        } flex items-center gap-2 min-w-[120px] justify-center`}
                        disabled={status === 'processing'}
                      >
                        {status === 'not_started' && (
                          <>
                            <Upload size={18} />
                            Upload
                          </>
                        )}
                        {status === 'uploading' && 'Uploading...'}
                        {status === 'processing' && 'Processing...'}
                        {(status === 'ready_for_review' || status === 'reviewing') && 'View Progress'}
                        {status === 'completed' && (
                          <>
                            <CheckCircle size={18} />
                            View
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionDetailPage;
