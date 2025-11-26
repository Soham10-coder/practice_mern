import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import Switch from "@mui/material/Switch";
import Alert from "@mui/material/Alert";

function App() {
  return (
    <div style={{ padding: 30 }}>

      {/* AppBar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            MUI Important Components Mix
          </Typography>
     <Button color="inherit">Home</Button>
        </Toolbar>
      </AppBar>

      <br /><br />

      {/* Button */}
      <Button variant="contained" color="secondary">
        Click Me
      </Button>
      <br /><br />

      {/* TextField */}
      <TextField label="Enter Name" variant="outlined" />
      <br /><br />

      {/* Checkbox */}
      <Checkbox /> Accept Terms
      <br /><br />

      {/* Switch */}
      <Switch /> Enable Option
      <br /><br />

      {/* Alert */}
      <Alert severity="success">
        This is a Success Alert!
      </Alert>

    </div>
  );
}

export default App;
