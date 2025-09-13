import React from "react";
import { GoogleLogin } from "@react-oauth/google";
const Landing = ({isLogin}) => {
  return (
    <>
      <GoogleLogin
        onSuccess={(cred) => {
          console.log(cred);
        }}
        onError={()=>{console.log("login failed");
        }}
      />
    </>
  );
};

export default Landing;
