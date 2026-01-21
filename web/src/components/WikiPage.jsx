import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import MarkdownViewer from './MarkdownViewer'

function WikiPage({ slug: propSlug, isHome = false }) {
    const { slug: paramSlug } = useParams()
    const slug = propSlug || paramSlug

    const [content, setContent] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        loadPage()
    }, [slug])

    const loadPage = async () => {
        setLoading(true)
        setError(null)

        try {
            const url = isHome ? '/wiki.md' : `/subjects/${slug}.md`
            const response = await fetch(url)

            if (!response.ok) {
                throw new Error(`Page not found: ${slug}`)
            }

            const markdown = await response.text()
            setContent(markdown)
            setLoading(false)
        } catch (err) {
            setError(err.message)
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="page-loading">
                <div className="loading-spinner"></div>
                <p>Loading page...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="page-error">
                <h1>Error</h1>
                <p>{error}</p>
                <p className="hint">Make sure the markdown files have been generated using the wiki-generator script.</p>
            </div>
        )
    }

    return (
        <div className="wiki-page">
            <MarkdownViewer content={content} />
        </div>
    )
}

export default WikiPage
