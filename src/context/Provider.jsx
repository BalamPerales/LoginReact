import Contexto from "./Contexto";
import { useContext, useReducer } from "react";
import MiReducer from "./MiReducer";
import type from "./type";

const inicio = () =>{
    const user = localStorage.getItem("usuario");
    try {
        const parsedUser = user ? JSON.parse(user) : null;
        return {
            logged: !!parsedUser,
            usuario: parsedUser
        };
    } catch {
        localStorage.removeItem("usuario");
        return {
            logged: false,
            usuario: null
        };
    }
}

const Provider = ({children}) => {
    const[logeado,dispatch] = useReducer(MiReducer,{},inicio);
    const login = (sesion) =>{
        const action = {
            type:type.login,
            playload:sesion
        }
        localStorage.setItem('usuario',JSON.stringify(sesion));
        dispatch(action);
    }
    const cerrar_sesion = () =>{
        const action = {
            type:type.logout,
            playload:null
        }
        localStorage.removeItem('usuario');
        dispatch(action);
    }
  return (
    <Contexto.Provider value={{...logeado,login,cerrar_sesion}}>
        {children}
    </Contexto.Provider>
  )
}

export default Provider;
