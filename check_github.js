const https = require('https');
const formLink = 'https://forms.gle/EpYZr1ut2WvG3Pc89';

function fetchRaw(filePath) {
    return new Promise((resolve, reject) => {
        https.get('https://raw.githubusercontent.com/nnjoohyeon-cloud/joystudio/main/' + filePath, { headers: { 'User-Agent': 'node' } }, res => {
            let data = Buffer.alloc(0);
            res.on('data', d => data = Buffer.concat([data, d]));
            res.on('end', () => resolve({ status: res.statusCode, data }));
        }).on('error', reject);
    });
}

async function check() {
    const navbar = await fetchRaw('components/navbar.tsx');
    const navText = navbar.data.toString('utf8');
    console.log('=== navbar.tsx (Status: ' + navbar.status + ') ===');
    const lines = navText.split('\n');
    lines.forEach((line, i) => {
        if (line.includes('label:') || line.includes('forms.gle')) {
            console.log('  Line ' + (i + 1) + ': ' + line.trim());
        }
    });

    const hero = await fetchRaw('components/hero-section.tsx');
    const heroText = hero.data.toString('utf8');
    console.log('\n=== hero-section.tsx ===');
    heroText.split('\n').forEach((line, i) => {
        if (line.includes('forms.gle') || line.includes('href=')) console.log('  Line ' + (i + 1) + ': ' + line.trim());
    });

    const pricing = await fetchRaw('components/pricing-section.tsx');
    const pricingText = pricing.data.toString('utf8');
    console.log('\n=== pricing-section.tsx ===');
    pricingText.split('\n').forEach((line, i) => {
        if (line.includes('forms.gle') || line.includes('href=')) console.log('  Line ' + (i + 1) + ': ' + line.trim());
    });

    const cta = await fetchRaw('components/cta-section.tsx');
    const ctaText = cta.data.toString('utf8');
    console.log('\n=== cta-section.tsx ===');
    ctaText.split('\n').forEach((line, i) => {
        if (line.includes('forms.gle') || line.includes('href=')) console.log('  Line ' + (i + 1) + ': ' + line.trim());
    });

    console.log('\n=== SUMMARY ===');
    console.log('navbar - formLink OK:', navText.includes(formLink));
    console.log('hero   - formLink OK:', heroText.includes(formLink));
    console.log('pricing- formLink OK:', pricingText.includes(formLink));
    console.log('cta    - formLink OK:', ctaText.includes(formLink));
}
check();
