import React, { Suspense, useState } from "react";
import Loader from "../components/Common/Loader";
import ErrorBoundary from "../components/ErrorHandling/ErrorBoundary";
import Modal from "../components/Portal/Modal";

const CourseDetails = React.lazy(() =>
  import("../components/Lazy/CourseDetails")
);
const InstructorProfile = React.lazy(() =>
  import("../components/Lazy/InstructorProfile")
);

function ProductCard() {
  throw new Error("Product failed");
}

function Home() {
  const [showCourse, setShowCourse] = useState(false);
  const [showInstructor, setShowInstructor] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [showError, setShowError] = useState(false);

  return (
    <div>
      <h2>Lazy Loading & Code Splitting + Pure Components + Portal + Error Boundary</h2>

      <button onClick={() => setShowCourse(true)}>View Course Details</button>
      <button onClick={() => setShowInstructor(true)}>View Instructor</button>
      <button onClick={() => setOpenModal(true)}>Open Modal</button>
      <button onClick={() => setShowError(true)}>Trigger Error</button>

      <Suspense fallback={<Loader />}>
        {showCourse && <CourseDetails />}
        {showInstructor && <InstructorProfile />}
      </Suspense>

      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <h3>This is Portal Modal</h3>
      </Modal>

      <ErrorBoundary>
        {showError && <ProductCard />}
      </ErrorBoundary>
    </div>
  );
}

export default Home;