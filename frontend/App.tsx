import "./design-tokens.css";
import "./App.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <h2>ASSINADOR</h2>
        <span>PDF MANAGER</span>
      </div>

      <nav>
        <p className="nav-label">PRINCIPAL</p>

        <a className="nav-item active">
          Dashboard
        </a>

        <a className="nav-item">
          Documentos
        </a>

        <a className="nav-item">
          Conferência
        </a>

        <p className="nav-label">GERENCIAMENTO</p>

        <a className="nav-item">
          Funcionários
        </a>

        <a className="nav-item">
          Configurações
        </a>
      </nav>
    </aside>
  );
}

function Header() {
  return (
    <header className="header">
      <div>
        <h2>Área de trabalho</h2>
        <p>Gerenciamento de documentos PDF</p>
      </div>

      <div className="header-info">
        Operador
      </div>
    </header>
  );
}

function Dashboard() {
  return (
    <main className="dashboard">
      <section className="welcome">
        <h1>Bem-vindo ao assinador</h1>
        <p>
          Organize, processe e confira seus documentos.
        </p>
      </section>

      <section className="stats">
        <div className="stat-card">
          <span>Na entrada</span>
          <strong>50</strong>
        </div>

        <div className="stat-card">
          <span>Processados</span>
          <strong>32</strong>
        </div>

        <div className="stat-card">
          <span>Aguardando conferência</span>
          <strong>18</strong>
        </div>
      </section>

      <section className="document-panel">
        <h2>Documentos recentes</h2>
        <p>Os documentos importados aparecerão aqui.</p>
      </section>
    </main>
  );
}

function App() {
  return (
    <div className="app-container">
      <Sidebar />

      <div className="main-container">
        <Header />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
