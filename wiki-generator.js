#!/usr/bin/env node

const fs = require('fs').promises;
const path = require('path');
const yaml = require('js-yaml');

/**
 * Personal Wiki Generator
 * Reads subjects.yaml and generates individual markdown files + wiki.md TOC
 */

const SUBJECTS_FILE = 'subjects.yaml';
const OUTPUT_DIR = 'subjects';
const WIKI_FILE = 'wiki.md';

/**
 * Slugify a subject name for file naming
 */
function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

/**
 * Generate markdown content for a subject
 */
function generateSubjectMarkdown(subject) {
    const { name, description, topics = [], content = '' } = subject;

    let markdown = `# ${name}\n\n`;

    if (description) {
        markdown += `> ${description}\n\n`;
    }

    markdown += `---\n\n`;

    if (topics.length > 0) {
        markdown += `## Topics\n\n`;
        topics.forEach(topic => {
            if (typeof topic === 'string') {
                markdown += `- ${topic}\n`;
            } else if (topic.name) {
                markdown += `- **${topic.name}**`;
                if (topic.description) {
                    markdown += `: ${topic.description}`;
                }
                markdown += `\n`;
            }
        });
        markdown += `\n`;
    }

    if (content) {
        markdown += `## Content\n\n${content}\n`;
    } else {
        markdown += `## Content\n\n`;
        markdown += `*This section is ready for your notes and documentation.*\n\n`;

        if (topics.length > 0) {
            topics.forEach(topic => {
                const topicName = typeof topic === 'string' ? topic : topic.name;
                markdown += `### ${topicName}\n\n`;
                markdown += `Add your notes here...\n\n`;
            });
        }
    }

    return markdown;
}

/**
 * Generate the main wiki.md table of contents
 */
function generateWikiTOC(subjects) {
    let markdown = `# Personal Wiki\n\n`;
    markdown += `Welcome to your personal wiki! This is an automatically generated index of all subjects.\n\n`;
    markdown += `---\n\n`;
    markdown += `## Table of Contents\n\n`;

    subjects.forEach(subject => {
        const slug = slugify(subject.name);
        const filename = `${slug}.md`;
        markdown += `- [${subject.name}](subjects/${filename})`;
        if (subject.description) {
            markdown += ` - ${subject.description}`;
        }
        markdown += `\n`;
    });

    markdown += `\n---\n\n`;
    markdown += `## Quick Stats\n\n`;
    markdown += `- **Total Subjects**: ${subjects.length}\n`;
    markdown += `- **Last Updated**: ${new Date().toISOString().split('T')[0]}\n\n`;

    markdown += `## How to Use\n\n`;
    markdown += `1. Click on any subject above to view its dedicated page\n`;
    markdown += `2. Each subject contains relevant topics and notes\n`;
    markdown += `3. Use wiki-style links like [[Subject Name]] to reference other subjects\n`;
    markdown += `4. Edit the markdown files directly to add content\n`;

    return markdown;
}

/**
 * Main execution function
 */
async function main() {
    try {
        console.log('📚 Personal Wiki Generator\n');

        // Read subjects file
        console.log(`📖 Reading ${SUBJECTS_FILE}...`);
        const yamlContent = await fs.readFile(SUBJECTS_FILE, 'utf8');
        const config = yaml.load(yamlContent);

        if (!config.subjects || !Array.isArray(config.subjects)) {
            throw new Error('subjects.yaml must contain a "subjects" array');
        }

        const subjects = config.subjects;
        console.log(`✓ Found ${subjects.length} subjects\n`);

        // Create output directory
        await fs.mkdir(OUTPUT_DIR, { recursive: true });
        console.log(`📁 Created ${OUTPUT_DIR}/ directory\n`);

        // Generate individual subject files
        console.log('📝 Generating subject files...');
        for (const subject of subjects) {
            const slug = slugify(subject.name);
            const filename = `${slug}.md`;
            const filepath = path.join(OUTPUT_DIR, filename);
            const markdown = generateSubjectMarkdown(subject);

            await fs.writeFile(filepath, markdown, 'utf8');
            console.log(`  ✓ ${filename}`);
        }

        // Generate wiki.md TOC
        console.log('\n📋 Generating wiki.md...');
        const wikiContent = generateWikiTOC(subjects);
        await fs.writeFile(WIKI_FILE, wikiContent, 'utf8');
        console.log('  ✓ wiki.md\n');

        console.log('✅ Wiki generation complete!\n');
        console.log('Next steps:');
        console.log('  1. Review the generated markdown files in subjects/');
        console.log('  2. Edit the files to add your content');
        console.log('  3. Run the React app: cd web && npm install && npm run dev');
        console.log('  4. Or use Docker: docker-compose up --build\n');

    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

// Run if called directly
if (require.main === module) {
    main();
}

module.exports = { generateSubjectMarkdown, generateWikiTOC, slugify };
