import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import WikiPage from './components/WikiPage'

function App() {
    const [subjects, setSubjects] = useState([])
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Load the list of subjects from the wiki.md file
        loadSubjects()
    }, [])

    const loadSubjects = async () => {
        try {
            // Fetch wiki.md to extract subject list
            const response = await fetch('/wiki.md')
            const content = await response.text()

            // Parse markdown links to extract subjects
            const linkPattern = /\[(.+?)\]\(subjects\/(.+?)\.md\)/g
            const foundSubjects = []
            let match

            while ((match = linkPattern.exec(content)) !== null) {
                foundSubjects.push({
                    name: match[1],
                    slug: match[2]
                })
            }

            setSubjects(foundSubjects)
            setLoading(false)
        } catch (error) {
            console.error('Error loading subjects:', error)
            setLoading(false)
        }
    }

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading wiki...</p>
            </div>
        )
    }

    return (
        <Router>
            <div className="app">
                <Sidebar
                    subjects={subjects}
                    isOpen={sidebarOpen}
                    onToggle={toggleSidebar}
                />

                <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
                    <button className="sidebar-toggle" onClick={toggleSidebar}>
                        {sidebarOpen ? '‹' : '›'}
                    </button>

                    <Routes>
                        <Route path="/" element={<WikiPage slug="home" isHome={true} />} />
                        <Route path="/subject/:slug" element={<WikiPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </Router>
    )
}

export default App
