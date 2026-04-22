function Sidebar({ user, onLogout }) {
    return (
      <div className="sidebar">
        <div className="user-info">
          <span>👤 {user.username}</span>
        </div>
        <div className="online">
          <h4>В сети</h4>
          <div className="user-online">🟢 {user.username} (вы)</div>
          <div className="user-online">🟢 Другие пользователи</div>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          🚪 Выйти
        </button>
      </div>
    );
  }
  
  export default Sidebar;
  