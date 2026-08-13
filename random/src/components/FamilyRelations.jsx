function FamilyRelations({ formData, setFormData, previousPage, submitForm }) {
  const addFamilyMember = () => {
    setFormData((prev) => ({
      ...prev,
      familyMembers: [
        ...prev.familyMembers,
        {
          name: "",
          relationship: "",
          age: "",
        },
      ],
    }));
  };

  const removeFamilyMember = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      familyMembers: prev.familyMembers.filter(
        (_, index) => index !== indexToRemove,
      ),
    }));
  };

  const handleFamilyChange = (index, e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updatedMembers = [...prev.familyMembers];

      updatedMembers[index] = {
        ...updatedMembers[index],
        [name]: value,
      };

      return {
        ...prev,
        familyMembers: updatedMembers,
      };
    });
  };

  return (
    <form onSubmit={submitForm}>
      <div className="page-header">
        <h1>Family Relations</h1>
        <p>Please provide your family information.</p>
      </div>

      <div className="family-list">
        {formData.familyMembers.map((member, index) => (
          <div className="family-card" key={index}>
            <div className="family-card-header">
              <h3>Family Member {index + 1}</h3>

              {formData.familyMembers.length > 1 && (
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => removeFamilyMember(index)}
                >
                  Delete
                </button>
              )}
            </div>

            <div className="family-grid">
              <div className="form-group">
                <label>Name</label>

                <input
                  type="text"
                  name="name"
                  value={member.name}
                  onChange={(e) => handleFamilyChange(index, e)}
                  placeholder="Full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Relationship</label>

                <input
                  type="text"
                  name="relationship"
                  value={member.relationship}
                  onChange={(e) => handleFamilyChange(index, e)}
                  placeholder="Example: Mother"
                  required
                />
              </div>

              <div className="form-group">
                <label>Age</label>

                <input
                  type="number"
                  name="age"
                  value={member.age}
                  onChange={(e) => handleFamilyChange(index, e)}
                  placeholder="Age"
                  min="0"
                  required
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="add-button" onClick={addFamilyMember}>
        + Add Family Member
      </button>

      <div className="button-row">
        <button
          type="button"
          className="secondary-button"
          onClick={previousPage}
        >
          ← Back
        </button>

        <button type="submit" className="primary-button">
          Submit Form
        </button>
      </div>
    </form>
  );
}

export default FamilyRelations;
