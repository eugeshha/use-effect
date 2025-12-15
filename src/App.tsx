import { useState } from 'react';
import List from './components/List';
import Details from './components/Details';
import type { UserInfo } from './types';
import './App.css';

/** Главный компонент приложения с двумя колонками: список пользователей и детали. */
function App() {
  const [selectedUser, setSelectedUser] = useState<UserInfo | null>(null);

  const handleSelectUser = (info: UserInfo) => {
    setSelectedUser(info);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">Список пользователей</h1>
        <div className="app-content">
          <List
            onSelectUser={handleSelectUser}
            selectedUserId={selectedUser?.id || null}
          />
          <Details info={selectedUser} />
        </div>
      </div>
    </div>
  );
}

export default App;
