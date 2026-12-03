export async function prerender() {
    const { message } = await import('./lazy.js');
    return `<h1>${message}</h1>`;
}
