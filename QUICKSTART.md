# Personal Wiki - Quick Reference

## 🚀 Quick Start

```bash
# Navigate to project
cd /home/jamie/git/react-wiki

# Install dependencies
npm install

# Generate wiki files
npm run generate

# Run with Docker
docker-compose up --build

# Access at http://localhost:3000
```

## 📝 Common Tasks

### Add a New Subject

1. Edit `subjects.yaml`:
```yaml
subjects:
  - name: Your Subject
    description: Brief description
    topics:
      - Topic 1
      - Topic 2
    content: |
      Your content here
```

2. Regenerate:
```bash
npm run generate
docker-compose restart
```

### Edit Content

**Option 1:** Edit `subjects.yaml` and regenerate
**Option 2:** Edit `.md` files in `subjects/` directly

### Use Wiki Links

```markdown
See [[Linux]] for commands
Learn about [[Docker]] containers
```

## 🐳 Docker Commands

```bash
# Build and start
docker-compose up --build

# Run in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down

# Rebuild after changes
docker-compose up --build
```

## 🛠️ Local Development

```bash
cd web
npm install
npm run dev
# Visit http://localhost:5173
```

## 📂 Project Structure

```
react-wiki/
├── subjects.yaml       # Edit this for subjects
├── wiki-generator.js   # Generator script
├── subjects/           # Generated .md files
├── wiki.md            # Generated TOC
├── web/               # React app
└── docker-compose.yml # Docker config
```

## 🎨 Customization

### Change Colors

Edit `web/src/styles/wiki.css`:
```css
:root {
  --bg-primary: #0d1117;
  --accent-color: #58a6ff;
  /* ... change these */
}
```

### Change Port

Edit `docker-compose.yml`:
```yaml
ports:
  - "8080:80"  # Change left side
```

## ❓ Troubleshooting

**Page not found?**
```bash
npm run generate
docker-compose restart
```

**No subjects in sidebar?**
- Check `wiki.md` exists
- Verify markdown files in `subjects/`

**Port 3000 in use?**
- Change port in `docker-compose.yml`

---

**Full docs:** See [README.md](file:///home/jamie/git/react-wiki/README.md)
