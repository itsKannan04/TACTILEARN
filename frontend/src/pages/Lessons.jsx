import React from "react";
import LessonViewer from "../components/LessonViewer";

const Lessons = () => {
  return (
    <div className="max-w-6xl mx-auto py-10">

      <h1 className="text-3xl font-bold text-center mb-8">
        Lessons Page
      </h1>

      <LessonViewer />

    </div>
  );
};

export default Lessons;

