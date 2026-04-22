import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import Login from './components/Login';
import Chat from './components/Chat';
import Sidebar from './components/Sidebar';
import './styles/global.css';
import './styles/App.css';

function App() {
  const { user, loading, register, login, logout } = useAuth();
  const { messages, sendMessage } = useMessages(user);

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  if (!user) {
    return <Login onLogin={login} onRegister={register} />;
  }

  return (
    <div className="messenger">
      <Sidebar user={user} onLogout={logout} />
      <Chat user={user} messages={messages} onSendMessage={sendMessage} />
    </div>
  );
}

export default App;