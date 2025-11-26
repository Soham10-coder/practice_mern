function App(){
const handlesubmit = (e) =>{
e.preventDefault();
alert("Form Submitted");
};

return(
 <div
        style={{
          backgroundColor: "yellowgreen",
          padding: "40px",
          margin: "auto",
          marginTop: "100px",
          width: "400px",
          height: "200px",
          textAlign: "center",
          color: "white",
          borderRadius: "10px"
        }}
      ><h2>Registeration form</h2>

<form onSubmit={handlesubmit}>
<label>Name: </label>
<input type="text"/><br/><br/>
<label>Email: </label>
<input type ="email"/><br/><br/>
<button type = "submit" >Register</button>
</form>
</div>
);
}export default App;


