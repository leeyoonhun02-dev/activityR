function BasicInfo({ formData, setFormData, nextPage }) {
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
        <h1>Annual Physical Exam</h1>
        <p>Basic Information</p>
      </div>

      <div className="form-grid">
        <div className="form-group full-width">
          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label>Birthday</label>

          <input
            type="date"
            name="birthday"
            value={formData.birthday}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@email.com"
            required
          />
        </div>

        <div className="form-group full-width">
          <label>Address</label>

          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
        </div>

        <div className="form-group">
          <label>Height (cm)</label>

          <input
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            placeholder="170"
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Weight (kg)</label>

          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="65"
            min="1"
            required
          />
        </div>
      </div>

      <div className="button-row end">
        <button type="submit" className="primary-button">
          Next →
        </button>
      </div>
    </form>
  );
}

export default BasicInfo;
