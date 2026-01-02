function Settings() {
  const settings = ["dark", "light"];
  return (
    <div className="tab-content">
      {settings.map((set) => {
        return (
          <div className="form-field">
            <input type="radio" id={set} name={set} value={set} />
            <label htmlFor={set}>{set}</label>
          </div>
        );
      })}
    </div>
  );
}

export default Settings;
