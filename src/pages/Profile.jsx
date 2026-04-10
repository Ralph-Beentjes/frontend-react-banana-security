import React, {useContext, useEffect, useState} from 'react';
import { Link } from 'react-router-dom';
import {AuthContext} from "../context/AuthContext";
import axios from "axios";


function Profile() {
    const [content, setContent] = useState('');
    const [title, setTitle] = useState('');

    const { user } = useContext(AuthContext);
    const token = localStorage.getItem('token');

    useEffect(() => {
        getSecrets();
    }, [])

    async function getSecrets(){
        try {
            const response = await axios.get(`https://novi-backend-api-wgsgz.ondigitalocean.app/api/secrets`, {
                headers: {
                    'novi-education-project-id': '2eacacd0-4cc3-4c05-8b86-ae7fa8bed51e',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                }
            })
            console.log(response);
            setContent(response.data[0].content);
            setTitle(response.data[0].title);
        } catch(e) {
            console.error(e);
        }
    }

    return (
    <>
      <h1>Profielpagina</h1>
      <section>
        <h2>Gegevens</h2>
        <p><strong>Gebruikersnaam:</strong> Username is geen property dat we terugkrijgen van de NOVI API met een GET-request</p>
        <p><strong>Email:</strong> {user.email}</p>
      </section>
      <section>
        <h2>Strikt geheime profiel-content</h2>
        <p><strong>{title}</strong></p>
        <p>{content}</p>
      </section>
      <p>Terug naar de <Link to="/">Homepagina</Link></p>
    </>
  );
}

export default Profile;