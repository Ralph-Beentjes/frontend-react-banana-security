import React, {createContext, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import isTokenValid from "../helpers/isTokenValid";
import axios from "axios";

export const AuthContext = createContext({})

function AuthContextProvider ({ children }){
    const [auth, setAuth] = useState({
        isAuth: false,
        user: null,
        status: 'pending',
    });

    useEffect(()=> {
        const token = localStorage.getItem('token');
        if (token){
            const decodedToken = jwtDecode(token);
            if (isTokenValid(decodedToken.exp)){
                // plaats hier GET-request om alle benodigde gegevens opnieuw op te halen
                // met de data die we terug krijgen kunnen we de state weer vullen
                async function getUser (){
                    try {
                        const response = await axios.get (`https://novi-backend-api-wgsgz.ondigitalocean.app/api/users/${decodedToken.userId}`, {
                            headers: {
                                'novi-education-project-id': '2eacacd0-4cc3-4c05-8b86-ae7fa8bed51e',
                                'Authorization': `${token}`,
                            }
                        });
                        setAuth({
                            isAuth: true,
                            user: {
                                email: response.data.email,
                                roles: response.data.roles,
                            },
                            status: 'done',
                        });
                        console.log(response.data);
                    } catch(e) {
                        console.error(e);
                        setAuth({
                            isAuth: false,
                            user: null,
                            status: 'done',
                        })
                    }
                }

                getUser();

            } else {
                setAuth({
                    isAuth: false,
                    user: null,
                    status: 'done',
                });
            }
        } else {
            setAuth({
                isAuth: false,
                user: null,
                status: 'done',
            })
        }
    }, [] );

    const navigate = useNavigate();

    function login(userDetails){
        localStorage.setItem('token', userDetails.token);
        setAuth({
            isAuth: true,
            user: {
                email: userDetails.user.email,
                roles: userDetails.user.roles,
            },
            status: 'done',
        });
        console.log('Gebruiker is ingelogd!');
        navigate('/profile');
    }

    function logout(){
        localStorage.removeItem('token');
        setAuth({
            isAuth: false,
            user: null,
            status: 'done',
        });
        console.log('Gebruiker is uitgelogd!')
        navigate('/');
    }

    const data = {
        isAuth: auth.isAuth,
        user: auth.user,
        status: auth.status,
        login: login,
        logout: logout,
    }

    return (
        <AuthContext.Provider value={data}>
            {auth.status === 'done' ? children : <p>Loading...</p>}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider;