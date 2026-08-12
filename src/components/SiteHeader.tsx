import { Link } from 'react-router-dom';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo">
          Travel
        </Link>
        <nav>
          <Link to="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}
