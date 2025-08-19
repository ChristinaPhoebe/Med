import React, {useState} from "react";
import { useNavigate } from "react-router-dom";


function Auth(){
    const navigate = useNavigate();
    const [mode, SetMode]= useState('login');
    const [role, SetRole]= useState ('Patient');
    const [email, SetEmail]= useState ('');
    const [password, SetPassword]= useState ('');
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [loggedIn, SetLoggedIn]= useState (false);

    //login backend added
    const handleLogin = async (e) => {
    e.preventDefault();
    if (email && password) {
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      console.log("login response:",data);
      if (res.ok) {
        alert("Logged in!");
        localStorage.setItem("token",data.token)
        localStorage.setItem("userData", JSON.stringify(data.user));
        localStorage.setItem("userId", data.user._id);
        SetLoggedIn(true);
        navigate("/home");
      } else {
        alert("!! " + data.message);
      }
      } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong. Try again later.");
    }
  } else {
    alert("Please enter both email and password.");
  }
};
    //registration backend added
    const handleRegister = async (e) => {
  e.preventDefault();
  if (name && email && phone && password) {
    const userData = {
      role,
      name,
      email,
      password,
      phone,
      specialization: role === "Doctor" ? specialization : ""
    };

    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration successful! Now please login.");
        SetMode("login");
      } else {
        alert("!!" + data.message);
      }

    } catch (err) {
      console.error("Registration error:", err);
      alert("Something went wrong. Try again later.");
    }
  } else {
    alert("Please fill in all required fields.");
  }
};

    return(
      <div style={{position:"relative",height:"100vh",overflow:"hidden"}}>

        <h1 style={{color:"white",marginTop:"80px",marginLeft:"490px"}}>WELCOME TO MED</h1>
        <p style={{color:"white",marginLeft:"510px"}}>Please Register to continue using the Web.</p>

        <div style={{
          backgroundImage:"url('/ImageOne.jpg')",
          backgroundSize:"cover",
          backgroundPosition:"center",
          filter:"blur(8px)",
          position:"absolute",
          inset:0,
          zIndex:-2
        }}></div>

        <div style={{
          position:"absolute",
          inset:0,
          backgroundColor:"rgba(0,0,0,0.3)",
          zIndex:-1
        }}></div>

        <div style={{
            maxWidth:"250px",
            margin:"50px auto",
            padding:"20px",
            border:"solid",
            border:"hidden",
            borderRadius:"15px",
            marginLeft:"500px",
            marginTop:"80px",
            backgroundColor:"rgba(255,255,255,0.5)",
            color:"black",
            boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
        }}>

            <h2>{mode==='login'?"LOGIN":"REGISTER"}</h2>

            <form onSubmit={mode==="login"?handleLogin:handleRegister}>
                <div>
                    <label>Login/Register as: </label>
                    <select value={role} onChange={(e)=> SetRole(e.target.value)}>
                        <option value="Doctor">Doctor</option>
                        <option value="Patient">Patient</option>
                    </select>
                </div>
                {mode==="register" &&(
                    <>
                    <div>
                        <input 
                        type="text" 
                        placeholder="Name" 
                        required
                        value={name}
                        onChange={(e)=> setName(e.target.value)}
                        />
                    </div>
                    <div>
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            {role === "Doctor" && (
              <div>
                <input
                  type="text"
                  placeholder="Specialization"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                />
              </div>
            )}
          </>
        )}
            <div>
               <input 
                type="email" 
                placeholder="email" 
                required
                value={email}
                onChange={(e)=> SetEmail(e.target.value)}/>
            </div>
            <div>    
                <input 
                type="password"
                placeholder="password"
                required
                value={password}
                onChange={(e)=>SetPassword(e.target.value)}/>
            </div>
                <button type="submit">{mode === "login" ? "Login" : "Register"}</button>
            </form>
            <p style={{ marginTop: "10px" }}>
            {mode === "login" ? (
            <>Don't have an account? <button onClick={() => SetMode("register")}>Register</button></>
            ) : (
            <>Already have an account? <button onClick={() => SetMode("login")}>Login</button></>
        )}
      </p>
        </div>
        </div>
    );
}
export default Auth;

