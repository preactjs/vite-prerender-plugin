import { defineConfig } from 'vite';
import { vitePrerenderPlugin } from 'vite-prerender-plugin';

// Vite 8.4+ suffixes the preload marker with a hash (`__VITE_PRELOAD__<hash>`);
// this mimics that output with older Vite versions.
const hashedPreloadMarker = () => ({
    name: 'hashed-preload-marker',
    renderChunk(code) {
        return code.replaceAll(
            '__VITE_PRELOAD__',
            '__VITE_PRELOAD__0123456789abcdef0123456789abcdef',
        );
    },
});

export default defineConfig({
    plugins: [hashedPreloadMarker(), vitePrerenderPlugin()],
});
