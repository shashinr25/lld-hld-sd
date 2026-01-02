import { useState } from "react";
import "./styles.css";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  let handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(username, password);
  };

  return (
    <>
      <form className="login-form-container" onSubmit={(e) => handleSubmit(e)}>
        <h3> Login </h3>
        <div className="form-field">
          <label> Username </label>
          <input
            type="text"
            id="username"
            name="username"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label> Password </label>
          <input
            type="password"
            id="password"
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form-action">
          <button type="submit"> Signin </button>
        </div>
      </form>
    </>
  );
}

export default LoginForm;
