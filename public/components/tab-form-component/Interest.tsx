function Interest() {
  const hobbies = ["Reading", "Travelling", "Coding"];
  return (
    <div className="tab-content">
      {hobbies.map((hobby) => {
        return (
          <div className="form-field">
            <input type="checkbox" id={hobby} name={hobby} value={hobby} />
            <label htmlFor={hobby}>{hobby}</label>
          </div>
        );
      })}
    </div>
  );
}

export default Interest;
