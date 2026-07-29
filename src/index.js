const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'realestate-leasing-hub-svelte-ts-v50',
        category: 'Real Estate Property Listing & Tenant Portal',
        tech: 'TypeScript / SvelteKit App',
        status: 'active'
    });
});

app.listen(PORT, () => {
    console.log(`[realestate-leasing-hub-svelte-ts-v50] Express engine listening on port ${PORT}`);
});
