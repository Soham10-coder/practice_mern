function App(){
const handlesubmit = (e) =>{
e.preventDefault();
alert("Form Submitted");
};

return(
<div style = {{padding:" 100px",backgroundColor:"skyblue",textAlign:"center",paddingLeft:"50px",paddingRight:"50px",marginLeft:"500px",marginRight:"500px",marginTop:"200px",borderRadius:"15px"}}>
<h2>Registeration form</h2>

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
