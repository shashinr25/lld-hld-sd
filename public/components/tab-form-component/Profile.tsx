function Profile() {
  return (
    <div className="tab-content">
      <div className="form-field">
        <label htmlFor="name"> Name: </label>
        <input type="text" id="name" name="name" />
      </div>
      <div className="form-field">
        <label htmlFor="age"> Age: </label>
        <input type="number" id="age" name="age" />
      </div>
      <div className="form-field">
        <label htmlFor="email"> Email: </label>
        <input type="email" id="email" name="email" />
      </div>
    </div>
  );
}

export default Profile;
