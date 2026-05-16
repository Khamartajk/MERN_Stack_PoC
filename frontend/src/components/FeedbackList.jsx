export default function FeedbackList({ feedbacks = [] }) {
  if (feedbacks.length === 0) {
    return <p className="text-gray-500">No feedback submitted yet.</p>;
  }

  return (
    <div className="space-y-4">
      {feedbacks.map((fb) => (
        <div
          key={fb._id}
          className="border p-4 rounded bg-white shadow"
        >
          <h3 className="font-semibold text-lg">
            {fb.studentName}
          </h3>

          <p className="text-sm text-gray-600">
            Course: {fb.courseName}
          </p>

          <p className="text-sm">
            Rating: <span className="font-medium">{fb.rating}</span>
          </p>

          {fb.comments && (
            <p className="text-gray-700 mt-2">
              {fb.comments}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
