import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSession } from '../context/SessionContext';
import { Challenge, UploadedImage } from '../types';
import { ArrowLeft, Check, Upload, Camera, X, ChevronRight, Loader2 } from 'lucide-react';

type UploadStep = 'select_challenges' | 'upload_images' | 'processing';

const UploadFlowPage: React.FC = () => {
  const { sessionId, studentId } = useParams<{ sessionId: string; studentId: string }>();
  const navigate = useNavigate();
  const { getStudent, updateStudentProgress, getStudentProgress, startAIProcessing } = useSession();
  
  const student = getStudent(studentId!);
  const existingProgress = getStudentProgress(studentId!);
  
  const [step, setStep] = useState<UploadStep>(
    existingProgress?.status === 'not_started' || !existingProgress ? 'select_challenges' : 'upload_images'
  );
  const [selectedChallenges, setSelectedChallenges] = useState<Challenge[]>(
    existingProgress?.selectedChallenges || []
  );
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(
    existingProgress?.currentChallengeIndex || 0
  );
  const [uploads, setUploads] = useState<Map<string, UploadedImage[]>>(new Map());
  
  useEffect(() => {
    if (existingProgress) {
      setStep(existingProgress.status === 'processing' ? 'processing' : 'upload_images');
      setCurrentChallengeIndex(existingProgress.currentChallengeIndex);
    }
  }, [existingProgress]);

  if (!student) {
    return <div>Student not found</div>;
  }

  const eligibleChallenges = student.availableChallenges.filter(
    c => c.currentScore === undefined || c.currentScore < 100
  );

  const toggleChallenge = (challenge: Challenge) => {
    setSelectedChallenges(prev => {
      const exists = prev.find(c => c.id === challenge.id);
      if (exists) {
        return prev.filter(c => c.id !== challenge.id);
      } else {
        return [...prev, challenge];
      }
    });
  };

  const handleNextFromSelection = () => {
    if (selectedChallenges.length === 0) return;
    
    updateStudentProgress(studentId!, {
      studentId: studentId!,
      selectedChallenges,
      uploads: [],
      status: 'uploading',
      currentChallengeIndex: 0,
      reviewedChallenges: 0
    });
    
    setStep('upload_images');
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const currentChallenge = selectedChallenges[currentChallengeIndex];
    const currentImages = uploads.get(currentChallenge.id) || [];
    
    if (currentImages.length >= currentChallenge.maxPages) {
      alert(`Maximum ${currentChallenge.maxPages} pages allowed for this challenge`);
      return;
    }

    const newImages: UploadedImage[] = Array.from(files).slice(0, currentChallenge.maxPages - currentImages.length).map(file => ({
      id: `${currentChallenge.id}-${Date.now()}-${Math.random()}`,
      url: URL.createObjectURL(file),
      file
    }));

    setUploads(prev => {
      const updated = new Map(prev);
      updated.set(currentChallenge.id, [...currentImages, ...newImages]);
      return updated;
    });
  };

  const removeImage = (challengeId: string, imageId: string) => {
    setUploads(prev => {
      const updated = new Map(prev);
      const images = updated.get(challengeId) || [];
      updated.set(challengeId, images.filter(img => img.id !== imageId));
      return updated;
    });
  };

  const handleNextChallenge = () => {
    const currentChallenge = selectedChallenges[currentChallengeIndex];
    const currentImages = uploads.get(currentChallenge.id) || [];
    
    if (currentImages.length === 0) {
      alert('Please upload at least one image for this challenge');
      return;
    }

    if (currentChallengeIndex < selectedChallenges.length - 1) {
      setCurrentChallengeIndex(prev => prev + 1);
    } else {
      // All challenges uploaded, start AI processing
      setStep('processing');
      updateStudentProgress(studentId!, {
        status: 'processing',
        currentChallengeIndex: 0
      });
      
      // Start AI processing
      startAIProcessing(studentId!);
      
      // Navigate back after a short delay
      setTimeout(() => {
        navigate(`/session/${sessionId}`);
      }, 2000);
    }
  };

  const currentChallenge = selectedChallenges[currentChallengeIndex];
  const currentImages = currentChallenge ? uploads.get(currentChallenge.id) || [] : [];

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
          
          <div className="flex items-center gap-4">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold text-2xl"
              style={{ backgroundColor: student.avatarColor }}
            >
              {student.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{student.name}</h1>
              <p className="text-sm text-gray-600">Level: {student.currentLevel}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step === 'select_challenges' ? 'bg-primary-600 text-white' : 'bg-green-500 text-white'
              }`}>
                {step === 'select_challenges' ? '1' : <Check size={20} />}
              </div>
              <span className="font-medium text-gray-700">Select Challenges</span>
            </div>
            
            <div className="w-16 h-1 bg-gray-300">
              <div className={`h-full transition-all ${step !== 'select_challenges' ? 'bg-primary-600 w-full' : 'w-0'}`} />
            </div>
            
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step === 'upload_images' ? 'bg-primary-600 text-white' : 
                step === 'processing' ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                {step === 'processing' ? <Check size={20} /> : '2'}
              </div>
              <span className="font-medium text-gray-700">Upload Images</span>
            </div>
            
            <div className="w-16 h-1 bg-gray-300">
              <div className={`h-full transition-all ${step === 'processing' ? 'bg-primary-600 w-full' : 'w-0'}`} />
            </div>
            
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step === 'processing' ? 'bg-primary-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                3
              </div>
              <span className="font-medium text-gray-700">AI Processing</span>
            </div>
          </div>
        </div>

        {/* Step 1: Select Challenges */}
        {step === 'select_challenges' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Challenges to Complete</h2>
            <p className="text-gray-600 mb-6">
              Select the challenges that {student.name} has completed in this session. 
              Only challenges with score below 100 or not yet attempted are shown.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {eligibleChallenges.map(challenge => {
                const isSelected = selectedChallenges.find(c => c.id === challenge.id);
                
                return (
                  <button
                    key={challenge.id}
                    onClick={() => toggleChallenge(challenge)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      isSelected 
                        ? 'border-primary-600 bg-primary-50' 
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{challenge.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {challenge.totalQuestions} questions • Up to {challenge.maxPages} pages
                        </p>
                        {challenge.currentScore !== undefined && (
                          <p className="text-sm text-gray-600 mt-1">
                            Current score: {challenge.currentScore}%
                          </p>
                        )}
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        isSelected 
                          ? 'border-primary-600 bg-primary-600' 
                          : 'border-gray-300'
                      }`}>
                        {isSelected && <Check size={16} className="text-white" />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between items-center pt-4 border-t">
              <p className="text-gray-600">
                {selectedChallenges.length} challenge(s) selected
              </p>
              <button
                onClick={handleNextFromSelection}
                disabled={selectedChallenges.length === 0}
                className="btn-primary flex items-center gap-2"
              >
                Next: Upload Images
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Upload Images */}
        {step === 'upload_images' && currentChallenge && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  Upload Images - {currentChallenge.name}
                </h2>
                <span className="text-sm font-medium text-gray-600">
                  Challenge {currentChallengeIndex + 1} of {selectedChallenges.length}
                </span>
              </div>
              <p className="text-gray-600">
                Upload or capture images of the student's answers. Maximum {currentChallenge.maxPages} pages for this challenge.
              </p>
            </div>

            {/* Upload Area */}
            <div className="mb-6">
              <label className="block">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={currentImages.length >= currentChallenge.maxPages}
                />
                <div className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  currentImages.length >= currentChallenge.maxPages
                    ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
                    : 'border-gray-300 hover:border-primary-500 hover:bg-primary-50'
                }`}>
                  <div className="flex flex-col items-center gap-3">
                    {currentImages.length >= currentChallenge.maxPages ? (
                      <>
                        <Check size={48} className="text-green-600" />
                        <p className="text-lg font-medium text-gray-900">Maximum pages reached</p>
                        <p className="text-sm text-gray-600">
                          {currentImages.length} of {currentChallenge.maxPages} pages uploaded
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="flex gap-4">
                          <Camera size={48} className="text-gray-400" />
                          <Upload size={48} className="text-gray-400" />
                        </div>
                        <p className="text-lg font-medium text-gray-900">
                          Click to upload or capture images
                        </p>
                        <p className="text-sm text-gray-600">
                          {currentImages.length} of {currentChallenge.maxPages} pages uploaded
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </label>
            </div>

            {/* Uploaded Images Preview */}
            {currentImages.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Uploaded Images ({currentImages.length})</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {currentImages.map(image => (
                    <div key={image.id} className="relative group">
                      <img
                        src={image.url}
                        alt="Uploaded"
                        className="w-full h-48 object-cover rounded-lg border-2 border-gray-200"
                      />
                      <button
                        onClick={() => removeImage(currentChallenge.id, image.id)}
                        className="absolute top-2 right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between items-center pt-4 border-t">
              <p className="text-gray-600">
                {currentImages.length > 0 ? 'Images uploaded successfully' : 'Please upload at least one image'}
              </p>
              <button
                onClick={handleNextChallenge}
                disabled={currentImages.length === 0}
                className="btn-primary flex items-center gap-2"
              >
                {currentChallengeIndex < selectedChallenges.length - 1 ? 'Next Challenge' : 'Start AI Processing'}
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Processing */}
        {step === 'processing' && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Loader2 size={64} className="text-primary-600 animate-spin mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-3">AI Processing Started</h2>
            <p className="text-gray-600 mb-6">
              The AI is now analyzing {student.name}'s answers. This may take a few moments.
            </p>
            <p className="text-sm text-gray-500">
              You will be redirected to the session page automatically...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadFlowPage;
