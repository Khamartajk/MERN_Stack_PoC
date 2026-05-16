import { useState } from 'react';
import api from '../lib/api';

export default function FeedbackForm({ onSuccess }) {
  const [form, setForm] = useState({
    studentName: '',
    courseName: '',
    rating: '',
    comments: '',
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    await api.post('/feedback', form);
    setForm({
      studentName: '',
      courseName: '',
      rating: '',
      comments: '',
    });
    onSuccess?.();
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-white p-6 rounded shadow space-y-4"
    >
      <input
        name="studentName"
        value={form.studentName}
        onChange={handleChange}
        placeholder="Student Name"
        className="w-full p-2 border rounded"
        required
      />

      <input
        name="courseName"
        value={form.courseName}
        onChange={handleChange}
        placeholder="Course Name"
        className="w-full p-2 border rounded"
        required
      />

      <input
        name="rating"
        type="number"
        value={form.rating}
        onChange={handleChange}
        placeholder="Rating (1–5)"
        className="w-full p-2 border rounded"
        required
      />

      <textarea
        name="comments"
        value={form.comments}
        onChange={handleChange}
        placeholder="Comments"
        className="w-full p-2 border rounded"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Feedback
      </button>
    </form>
  );
}
