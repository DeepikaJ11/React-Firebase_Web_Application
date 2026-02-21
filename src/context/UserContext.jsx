import { createContext, useContext, useEffect, useState } from "react";
import { __DB } from "../backend/FirebaseConfig";
import { AuthContextAPI } from "./AuthContext";
import { doc, onSnapshot } from "firebase/firestore";

export let UserContextAPI = createContext();

let UserProvider = (props) => {
  let { authUser } = useContext(AuthContextAPI);
  let [userProfile, setUserProfile] = useState(null);
  let [isLoading,setIsLoading]=useState(true)

  useEffect(() => {
    let fetchProfile = () => {
      let user_collection = doc(__DB, "user_profile", authUser?.uid);
      onSnapshot(user_collection, (data) => {
        //for get littlebit snap from database little
        setUserProfile(data.data());
      });
    };
    if (authUser) {
      fetchProfile();
    }
    setIsLoading(false)
  }, [authUser]);

  return (
    <UserContextAPI.Provider value={{ userProfile,isLoading }}>
      {props.children}
    </UserContextAPI.Provider>
  );
};
export default UserProvider;
