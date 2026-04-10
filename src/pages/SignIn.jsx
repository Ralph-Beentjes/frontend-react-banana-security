import React, {useContext, useState} from 'react';
import { Link } from 'react-router-dom';
import axios from "axios";
import {AuthContext} from "../context/AuthContext";

function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const {login} = useContext(AuthContext);

    async function handleSubmit(e){
        e.preventDefault();
        try {
            const response = await axios.post('https://novi-backend-api-wgsgz.ondigitalocean.app/api/login',{
                email: email,
                password: password,
            }, {
                headers: {
                'novi-education-project-id': '2eacacd0-4cc3-4c05-8b86-ae7fa8bed51e',
            }
            });
            login(response.data);
        } catch(e) {
            console.error(e);
        }
    }

    return (
    <>
        <h1>Inloggen</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab alias cum debitis dolor dolore fuga id molestias qui quo unde?</p>

        <form onSubmit={handleSubmit}>
            <label htmlFor='email'>Email:</label>
            <input type='text' name='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor='password'>Wachtwoord:</label>
            <input type='password' name='password' id='password' value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type='submit'>Inloggen</button>
        </form>

      <p>Heb je nog geen account? <Link to="/signup">Registreer</Link> je dan eerst.</p>
    </>
  );
}

export default SignIn;