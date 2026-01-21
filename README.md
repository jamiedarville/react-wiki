# Why did I make this
If you are anything like me, you've tried every possible method of storing all your notes, from Confluence or other SaaS hosted Wikis, to self hosting something.
But you always end up with a bunch of open text files in your working environment to quickly make and refer to notes.

I decided I just want to work on markdown files locally as that tends to be my go-to method of taking notes and they can just end up on GitHub in a private repo and that's my Wiki.

Ended up making a small React based app that can locally load a website for those who prefer not to host their notes on GitHub and want a local website to host their Wiki.

# Personal Wiki System

A powerful personal wiki system that generates Markdown documentation from a YAML configuration file and serves it through a beautiful React web application with Docker deployment.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Generate wiki markdown files
npm run generate

# 3. Run with Docker
docker-compose up --build

# 4. Access the wiki
# Open http://localhost:3000 in your browser
```

## 📁 Project Structure

```
react-wiki/
├── subjects.yaml              # Your wiki configuration
├── wiki-generator.js          # Markdown generator script
├── package.json               # Generator dependencies
├── wiki.md                    # Generated table of contents
├── subjects/                  # Generated markdown files
│   ├── linux.md
│   ├── windows.md
│   └── ...
├── web/                       # React application
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── components/
│       │   ├── Sidebar.jsx
│       │   ├── WikiPage.jsx
│       │   └── MarkdownViewer.jsx
│       └── styles/
│           └── wiki.css
└── docker-compose.yml
```

## 📝 How It Works

### 1. Configure Subjects (subjects.yaml)

Edit `subjects.yaml` to define your wiki subjects:

```yaml
subjects:
  - name: Linux
    description: Linux operating system
    topics:
      - Commands
      - File System
      - Networking
    content: |
      Your detailed content here...
      
  - name: Docker
    description: Container platform
    topics:
      - Basics
      - Images
      - Compose
```

**Why YAML?**
- ✅ Most human-readable format
- ✅ Supports comments for documentation
- ✅ Natural hierarchical structure
- ✅ No quote syntax clutter
- ✅ Industry standard for configuration

### 2. Generate Markdown Files

Run the generator script:

```bash
npm run generate
```

This creates:
- Individual `.md` files for each subject in `subjects/` directory
- `wiki.md` with a table of contents linking to all subjects

### 3. Serve with React App

The React web app provides:
- 📚 **Sidebar navigation** with all subjects
- 📄 **Markdown rendering** with syntax highlighting
- 🔗 **Internal wiki links** using `[[Subject]]` syntax
- 🎨 **Beautiful dark theme** optimized for reading
- 📱 **Responsive design** for mobile and desktop
- ⚡ **Fast performance** with Vite

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for containerized deployment)

### Local Development

```bash
# Install generator dependencies
npm install

# Generate markdown files
npm run generate

# Install web app dependencies
cd web
npm install

# Run development server
npm run dev

# App runs on http://localhost:5173
```

### Docker Deployment

```bash
# Build and start the container
docker-compose up --build

# Run in detached mode
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop the container
docker-compose down

# Access at http://localhost:3000
```

## ✨ Features

### Wiki-Style Internal Links

Use `[[Subject Name]]` in your markdown to link to other subjects:

```markdown
See [[Linux]] for more information on commands.
Check out [[Docker]] for containerization.
```

These automatically convert to clickable links in the web interface.

### Syntax Highlighting

Code blocks are automatically highlighted:

````markdown
```bash
docker-compose up -d
```

```python
def hello():
    print("Hello, World!")
```
````

### GitHub Flavored Markdown

Full GFM support including:
- Tables
- Task lists
- Strikethrough
- Autolinks
- And more!

## 📖 Usage Guide

### Adding New Subjects

1. Edit `subjects.yaml` and add a new subject:

```yaml
subjects:
  - name: New Subject
    description: Description here
    topics:
      - Topic 1
      - Topic 2
    content: |
      Your content here...
```

2. Regenerate markdown files:

```bash
npm run generate
```

3. Restart Docker container (if running):

```bash
docker-compose restart
```

### Editing Existing Content

You can edit either:

**Option 1: Edit subjects.yaml** (recommended for structure changes)
- Modify the YAML file
- Run `npm run generate` again
- This will regenerate all markdown files

**Option 2: Edit markdown files directly** (for content updates)
- Edit files in `subjects/` directory
- Changes are immediately visible (with Docker volume mount)
- Note: Will be overwritten if you regenerate from YAML

### Organizing Topics

Use nested topic structures in YAML:

```yaml
topics:
  - name: Advanced Topic
    description: Detailed description
  - name: Another Topic
    description: More details
```

## 🎨 Customization

### Styling

Edit `web/src/styles/wiki.css` to customize:
- Color scheme (CSS variables at top of file)
- Layout dimensions
- Typography
- Component styles

### Generator Template

Modify `wiki-generator.js` functions:
- `generateSubjectMarkdown()` - Change subject file format
- `generateWikiTOC()` - Customize table of contents

## 🐛 Troubleshooting

### "Page not found" errors

**Problem**: React app can't find markdown files

**Solution**:
```bash
# Make sure you've generated the markdown files
npm run generate

# Verify files exist
ls -la subjects/

# Rebuild Docker container
docker-compose up --build
```

### Sidebar shows "No subjects found"

**Problem**: `wiki.md` not found or malformed

**Solution**:
```bash
# Regenerate wiki.md
npm run generate

# Check file exists
cat wiki.md

# Restart Docker
docker-compose restart
```

### Changes not reflecting in Docker

**Problem**: Markdown file changes not visible

**Solution**:
```bash
# If you modified subjects.yaml
npm run generate
docker-compose restart

# If you edited .md files directly, they should auto-update via volume mount
# If not, restart the container
docker-compose restart
```

### Port 3000 already in use

**Problem**: Another service using port 3000

**Solution**:

Edit `docker-compose.yml`:
```yaml
ports:
  - "8080:80"  # Change 3000 to any available port
```

## 🔧 Advanced Configuration

### Change Port

Edit `docker-compose.yml`:

```yaml
ports:
  - "8080:80"  # Change left side to desired port
```

### Add Authentication

For production deployments, consider:
- Using nginx basic auth
- Adding a reverse proxy (e.g., Caddy, Traefik)
- Placing behind VPN

### Backup Your Wiki

```bash
# Backup subjects configuration
cp subjects.yaml subjects.yaml.backup

# Backup all markdown files
tar -czf wiki-backup-$(date +%Y%m%d).tar.gz subjects/ wiki.md subjects.yaml
```

## 📊 Architecture

```
┌─────────────────┐
│  subjects.yaml  │  Configuration file
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│ wiki-generator  │  Node.js script
└────────┬────────┘
         │
         ↓
┌─────────────────┐  ┌─────────────────┐
│  subjects/*.md  │  │    wiki.md      │  Generated files
└─────────────────┘  └─────────────────┘
         │                    │
         └────────┬───────────┘
                  ↓
         ┌────────────────┐
         │  React App     │  Web interface
         │   + Vite       │
         └────────┬───────┘
                  ↓
         ┌────────────────┐
         │     nginx      │  Production server
         └────────┬───────┘
                  ↓
         ┌────────────────┐
         │  Docker        │  Containerization
         │  (port 3000)   │
         └────────────────┘
```

## 🤝 Contributing

This is a personal wiki system, but you can extend it:

1. Add search functionality
2. Implement tags/categories
3. Add export to PDF
4. Version control integration
5. Multi-user support

## 📄 License

MIT License - Feel free to use and modify for your needs.

## 🙏 Acknowledgments

Built with:
- [React](https://react.dev/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool
- [react-markdown](https://github.com/remarkjs/react-markdown) - Markdown rendering
- [highlight.js](https://highlightjs.org/) - Syntax highlighting
- [Docker](https://www.docker.com/) - Containerization
- [nginx](https://nginx.org/) - Web server

---

**Happy documenting! 📚✨**
