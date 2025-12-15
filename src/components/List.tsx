import { useEffect, useState } from 'react';
import type { User, UserInfo } from '../types';
import './List.css';

interface ListProps {
  onSelectUser: (info: UserInfo) => void;
  selectedUserId: number | null;
}

/** Компонент списка пользователей с загрузкой данных через useEffect. */
const List = ({ onSelectUser, selectedUserId }: ListProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json'
        );

        if (!response.ok) {
          throw new Error('Ошибка при загрузке списка пользователей');
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleClick = (user: User) => {
    onSelectUser({ id: user.id, name: user.name });
  };

  if (loading) {
    return (
      <div className="list-container">
        <div className="loading">Загрузка списка пользователей...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="list-container">
        <div className="error">Ошибка: {error}</div>
      </div>
    );
  }

  return (
    <div className="list-container">
      <h2 className="list-title">Пользователи</h2>
      <ul className="list">
        {users.map((user) => (
          <li
            key={user.id}
            className={`list-item ${selectedUserId === user.id ? 'active' : ''}`}
            onClick={() => handleClick(user)}
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default List;
