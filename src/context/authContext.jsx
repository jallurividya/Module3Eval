import { Children, createContext, useContext, useState } from "react";

export const AuthContext = createContext();
export const AuthProvider = ({children})=>{
    const [user, setUser] = useState(null)
    const login = (email, password) => {
        setUser({email,password})
    }
    return (
        <AuthContext.Provider value={{user, login}}>
            {children}
        </AuthContext.Provider>
    )
}
export const useAuth = () => useContext(AuthContext)