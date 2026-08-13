function MedicalHistory({ formData, setFormData, nextPage, previousPage }) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    nextPage();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="page-header">
        <h1>Medical History</h1>
        <p>Please answer the questions below.</p>
      </div>

      <div className="question-card">
        <label className="question-title">Do you drink alcohol?</label>

        <div className="radio-row">
          <label>
            <input
              type="radio"
              name="drinksAlcohol"
              value="yes"
              checked={formData.drinksAlcohol === "yes"}
              onChange={handleChange}
              required
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="drinksAlcohol"
              value="no"
              checked={formData.drinksAlcohol === "no"}
              onChange={handleChange}
              required
            />
            No
          </label>
        </div>

        {formData.drinksAlcohol === "yes" && (
          <div className="hidden-question">
            <label>How often do you drink alcohol?</label>

            <textarea
              name="alcoholFrequency"
              value={formData.alcoholFrequency}
              onChange={handleChange}
              placeholder="Example: Once a week"
              required
            />
          </div>
        )}
      </div>

      <div className="question-card">
        <label className="question-title">Do you smoke?</label>

        <div className="radio-row">
          <label>
            <input
              type="radio"
              name="smokes"
              value="yes"
              checked={formData.smokes === "yes"}
              onChange={handleChange}
              required
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="smokes"
              value="no"
              checked={formData.smokes === "no"}
              onChange={handleChange}
              required
            />
            No
          </label>
        </div>

        {formData.smokes === "yes" && (
          <div className="hidden-question">
            <label>How often do you smoke?</label>

            <textarea
              name="smokingFrequency"
              value={formData.smokingFrequency}
              onChange={handleChange}
              placeholder="Example: 5 cigarettes per day"
              required
            />
          </div>
        )}
      </div>

      <div className="form-group">
        <label>Blood Type</label>

        <select
          name="bloodType"
          value={formData.bloodType}
          onChange={handleChange}
          required
        >
          <option value="">Select blood type</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
          <option value="unknown">I don't know</option>
        </select>
      </div>

      <div className="form-group">
        <label>Other Previous Conditions</label>

        <textarea
          name="previousConditions"
          value={formData.previousConditions}
          onChange={handleChange}
          placeholder="Enter previous medical conditions, if any"
        />
      </div>

      <div className="button-row">
        <button
          type="button"
          className="secondary-button"
          onClick={previousPage}
        >
          ← Back
        </button>

        <button type="submit" className="primary-button">
          Next →
        </button>
      </div>
    </form>
  );
}

export default MedicalHistory;
