import { useEffect, useState } from 'react';
import type { UserInfo, UserDetails } from '../types';
import './Details.css';

interface DetailsProps {
  info: UserInfo | null;
}

/** Компонент деталей пользователя с загрузкой данных через useEffect. */
const Details = ({ info }: DetailsProps) => {
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastLoadedId, setLastLoadedId] = useState<number | null>(null);

  useEffect(() => {
    if (!info || info.id === lastLoadedId) {
      return;
    }

    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          `https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json`
        );

        if (!response.ok) {
          throw new Error('Ошибка при загрузке данных пользователя');
        }

        const data = await response.json();
        setUserDetails(data);
        setLastLoadedId(info.id);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
        setUserDetails(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [info, lastLoadedId]);

  if (!info) {
    return (
      <div className="details-container">
        <div className="details-empty">Выберите пользователя из списка</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="details-container">
        <div className="loading">Загрузка данных пользователя...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-container">
        <div className="error">Ошибка: {error}</div>
      </div>
    );
  }

  if (!userDetails) {
    return (
      <div className="details-container">
        <div className="details-empty">Данные пользователя не найдены</div>
      </div>
    );
  }

  // Генерируем уникальный аватар для каждого пользователя на основе id
  const avatarUrl = userDetails.avatar.includes('pravatar.cc')
    ? `${userDetails.avatar}?img=${userDetails.id}`
    : userDetails.avatar;

  return (
    <div className="details-container">
      <div className="details-card">
        <img
          src={avatarUrl}
          alt={userDetails.name}
          className="details-avatar"
        />
        <h2 className="details-name">{userDetails.name}</h2>
        <div className="details-info">
          <div className="details-item">
            <span className="details-label">City:</span>
            <span className="details-value">{userDetails.details.city}</span>
          </div>
          <div className="details-item">
            <span className="details-label">Company:</span>
            <span className="details-value">{userDetails.details.company}</span>
          </div>
          <div className="details-item">
            <span className="details-label">Position:</span>
            <span className="details-value">{userDetails.details.position}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
