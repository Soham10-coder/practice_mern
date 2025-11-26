import React, { Component } from "react";

class Register extends Component {

  handlesubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted");
  };

  render() {
    return (
      <form onSubmit={this.handlesubmit}>
        <div style={{
          backgroundColor: "lightgrey",
          padding: "100px",
          margin: "auto",
          marginTop: "100px",
          width: "300px",
          textAlign: "center"
        }}>
          <h1><u>Register Page</u></h1>
          <br />

          <label>Username:  </label>
          <input type="text" placeholder="Enter Username" />
          <br /><br />

          <label>Password:  </label>
          <input type="password" placeholder="Enter Password" />
          <br /><br />

          <button type="submit" style={{ textAlign: "center" }}>
            Register
          </button>
        </div>
      </form>
    );
  }
}

export default Register;
