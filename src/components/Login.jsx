import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/slice/userSlice"
import { useNavigate } from "react-router-dom";

function login() {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState(""); 
  const [error, setError] = useState("");
  const dispatch = useDispatch(); 
  const navigate = useNavigate();


  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true }
      );
      console.log(res)
      dispatch(addUser(res.data));
      return navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    }
  };

  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true }
      );
      dispatch(addUser(res.data.data));
      return navigate("/profile");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    }
  };

  console.log("isLoginForm v==========",isLoginForm)

  return (
  <div className="flex justify-center my-10">
      <div className="card bg-base-300 w-96 ">    
            <p>{error}</p>
            {!isLoginForm ? (          
               <div>
              <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <legend className="fieldset-legend">Sign Up</legend>

                <label className="label">First Name</label>
                <input type="text" value={firstName} className="input" placeholder="First Name" onChange={(e) => setFirstName(e.target.value)} />

                <label className="label">Last Name</label>
                <input type="text" value={lastName} className="input" placeholder="Last Name" onChange={(e) => setLastName(e.target.value)}/>

                <label className="label">Password</label>
                <input type="password" value={password} className="input" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

                <label className="label">Email</label>
                <input type="text" value={emailId} className="input" placeholder="Email" onChange={(e) => setEmailId(e.target.value)} />
                <button className="btn btn-neutral mt-4" onClick={handleSignUp}> SignUp</button>
              </fieldset>  
              </div>
           
            ) :(
              <div>
             <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
              <legend className="fieldset-legend">Login</legend>

              <label className="label">Email</label>
              <input type="text" value={emailId} className="input" placeholder="Email" onChange={(e) => setEmailId(e.target.value)} />

              <label className="label">Password</label>
              <input type="password" value={password} className="input" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

              <button className="btn btn-neutral mt-4" onClick={handleLogin}>Login</button>
            </fieldset> 
            </div> 
            ) }      
          <p  className="m-auto cursor-pointer py-2"  onClick={() => setIsLoginForm((value) => !value)} >
            {isLoginForm ? "New User? Signup Here" : "Existing User? Login Here"}
          </p>
       
      </div>
    </div>

  )
}
export default login
