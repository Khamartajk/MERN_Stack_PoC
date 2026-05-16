import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    courseName: { type: String, required: true },
    rating: { type: Number, required: true },
    comments: { type: String },

  },
  { timestamps: true }
);


const Feedback = mongoose.models.Feedback ||mongoose.model('Feedback', feedbackSchema);

export default Feedback;