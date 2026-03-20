export default function generateHtml() {
    return `
        <html>
            <head>
                <title>${data.title}</title>
                <meta name="description" content="${data.description}">
            </head>
            <body>
                <h1>${data.title}</h1>
            </body>
        </html>
    `
}