import React, {useState} from 'react';
import { Link } from 'react-router-dom';
import axios from "axios";
import {useNavigate} from 'react-router-dom';

function SignUp() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    async function handleSubmit(e){
        e.preventDefault();
        try {
            const response = await axios.post ('https://novi-backend-api-wgsgz.ondigitalocean.app/api/users',{
                username: username,
                email: email,
                password: password,
                roles: ['user']
            }, {
                headers: {
                    'novi-education-project-id': '2eacacd0-4cc3-4c05-8b86-ae7fa8bed51e',
                }
            });
            console.log(response.data);
            navigate('/signin');
        } catch(e){
            console.error(e);
        }
    }

    return (
    <>
      <h1>Registreren</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur atque consectetur, dolore eaque eligendi
        harum, numquam, placeat quisquam repellat rerum suscipit ullam vitae. A ab ad assumenda, consequuntur deserunt
        doloremque ea eveniet facere fuga illum in numquam quia reiciendis rem sequi tenetur veniam?</p>
      <form onSubmit={handleSubmit}>
          <label htmlFor='username'>Gebruikersnaam:</label>
          <input type='text' name='username' id='username' value={username} onChange={(e) => setUsername(e.target.value)} />
          <label htmlFor='email'>Email:</label>
          <input type='text' name='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor='password'>Wachtwoord:</label>
          <input type='password' name='password' id='password' value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type='submit'>Registeren</button>
      </form>
      <p>Heb je al een account? Je kunt je <Link to="/signin">hier</Link> inloggen.</p>
    </>
  );
}

export default SignUp;