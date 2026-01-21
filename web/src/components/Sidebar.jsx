import { Link, useLocation } from 'react-router-dom'

function Sidebar({ subjects, isOpen, onToggle }) {
    const location = useLocation()

    return (
        <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
            <div className="sidebar-header">
                <h1 className="sidebar-title">
                    <Link to="/">📚 Personal Wiki</Link>
                </h1>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    <h2 className="nav-heading">Subjects</h2>
                    <ul className="nav-list">
                        {subjects.map((subject) => {
                            const isActive = location.pathname === `/subject/${subject.slug}`
                            return (
                                <li key={subject.slug} className={isActive ? 'active' : ''}>
                                    <Link to={`/subject/${subject.slug}`}>
                                        {subject.name}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </div>

                {subjects.length === 0 && (
                    <div className="nav-empty">
                        <p>No subjects found.</p>
                        <p className="hint">Run the generator script to create subjects.</p>
                    </div>
                )}
            </nav>

            <div className="sidebar-footer">
                <p className="subject-count">{subjects.length} subjects</p>
            </div>
        </aside>
    )
}

export default Sidebar
