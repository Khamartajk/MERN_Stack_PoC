import { useEffect, useState } from 'react';
import api from './lib/api';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';

export default function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch feedbacks from backend
  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await api.get('/feedback');
      setFeedbacks(response.data);
    } catch (error) {
      console.error('Error fetching feedbacks', error);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchFeedbacks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        
        <h1 className="text-3xl font-bold text-center">
          Course Feedback System (PoC)
        </h1>

        {/* Feedback Form */}
        <FeedbackForm onSuccess={fetchFeedbacks} />

        {/* Feedback List */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">
            Submitted Feedback
          </h2>

          {loading ? (
            <p className="text-gray-500">Loading feedback...</p>
          ) : (
            <FeedbackList feedbacks={feedbacks} />
          )}
        </div>

      </div>
    </div>
  );
}
