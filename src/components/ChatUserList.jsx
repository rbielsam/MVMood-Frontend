import { useEffect, useState, useContext } from "react";
import { LanguageContext } from "../contexts/language.context";
import { ComunidadContext } from "../contexts/comunidad.context";


export default function ChatUserList ({ onSelectUser }) {

    const API_URL = import.meta.env.VITE_API_URL;

    const { lang } = useContext(LanguageContext);
    const language = lang.ChatUserList;
    const errorLanguage = lang.errorChat;

    const { comunidadActiva } = useContext(ComunidadContext);

    const [users, setUsers] = useState([]);

    useEffect(() => {
        const getUserList = async () => {
            try {

                const url = comunidadActiva
                    ? `${API_URL}/api/users?comunidad=${encodeURIComponent(comunidadActiva)}`
                    : `${API_URL}/api/users`;

                const response  = await fetch(url, {
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem("token")}`,
                        "Accept": "application/json"
                    }
                });

                const data = await response.json();

                if (!response.ok || !Array.isArray(data)) {
                    console.error(`${errorLanguage.errorReceivedListUsers} ${data.message ?? response.status}`);
                    setUsers([]);
                    return;
                }

                setUsers(data);

            } catch (err) {
                console.error(`${errorLanguage.errorServerConnectionChat} ${err.message}`);
                setUsers([]);
            }
        }

        getUserList();
    }, [API_URL, comunidadActiva, errorLanguage.errorReceivedListUsers, errorLanguage.errorServerConnectionChat]);

    const listUsers = () => {
        return users.map(user => (
            <li key={user.id} className="user-item" onClick={() => onSelectUser(user)}>
                <p>{user.nickname}</p>
            </li>
        ))
    }

    return (
        <div className="users-list">
            <h3>{language.users}</h3>
            {users.length === 0 ? (
                <p className="users-list-empty">{language.no_users}</p>
            ) : (
                <ul className="users-list-items">
                    {listUsers()}
                </ul>
            )}
        </div>
    );

}
