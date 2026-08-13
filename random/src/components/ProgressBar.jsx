function ProgressBar({ currentPage }) {
  const steps = ["Basic Info", "Medical History", "Family Relations"];

  return (
    <div className="progress-wrapper">
      <div className="progress-steps">
        {steps.map((step, index) => {
          const stepNumber = index + 1;

          return (
            <div
              key={step}
              className={`progress-step ${
                currentPage >= stepNumber ? "active" : ""
              }`}
            >
              <div className="step-circle">{stepNumber}</div>

              <span>{step}</span>
            </div>
          );
        })}
      </div>

      <p className="step-counter">Step {currentPage} of 3</p>
    </div>
  );
}

export default ProgressBar;
