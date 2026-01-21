import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeHighlight from 'rehype-highlight'
import { Link } from 'react-router-dom'
import 'highlight.js/styles/github-dark.css'

function MarkdownViewer({ content }) {
    // Transform wiki-style links [[Subject]] to React Router links
    const processWikiLinks = (text) => {
        return text.replace(/\[\[(.+?)\]\]/g, (match, subject) => {
            const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
            return `[${subject}](/subject/${slug})`
        })
    }

    const processedContent = processWikiLinks(content)

    return (
        <div className="markdown-content">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, rehypeHighlight]}
                components={{
                    a: ({ node, href, children, ...props }) => {
                        // Handle internal links with React Router
                        if (href && href.startsWith('/')) {
                            return <Link to={href} {...props}>{children}</Link>
                        }
                        // External links open in new tab
                        return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
                    },
                    // Add heading anchors for deep linking
                    h1: ({ node, children, ...props }) => {
                        const id = typeof children === 'string'
                            ? children.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                            : undefined
                        return <h1 id={id} {...props}>{children}</h1>
                    },
                    h2: ({ node, children, ...props }) => {
                        const text = Array.isArray(children) ? children.join('') : children
                        const id = typeof text === 'string'
                            ? text.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                            : undefined
                        return <h2 id={id} {...props}>{children}</h2>
                    },
                    h3: ({ node, children, ...props }) => {
                        const text = Array.isArray(children) ? children.join('') : children
                        const id = typeof text === 'string'
                            ? text.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                            : undefined
                        return <h3 id={id} {...props}>{children}</h3>
                    },
                }}
            >
                {processedContent}
            </ReactMarkdown>
        </div>
    )
}

export default MarkdownViewer
