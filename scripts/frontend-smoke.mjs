import assert from 'node:assert/strict';

const baseUrl = process.env.FRONTEND_SMOKE_URL || 'http://127.0.0.1:3000';

async function page(path, expectedText) {
  const response = await fetch(new URL(path, baseUrl), { redirect: 'manual' });
  assert.equal(response.status, 200, `${path} should render successfully`);
  const html = await response.text();
  assert.ok(html.includes(expectedText), `${path} should contain its expected content`);
  return { response, html };
}

const home = await page('/', 'Supply chain data you can put in front of a buyer');
assert.ok(home.html.includes('Stop chasing the same answers'));
assert.ok(home.html.includes('Built for everyone in the chain'));
assert.ok(home.html.includes('A first pilot you can check'));
assert.ok(home.html.includes('The people shown are not FibraTrace customers.'));
assert.ok(home.html.includes('href="/customer-demo"'), 'homepage should promote the live demo');
assert.ok(home.html.includes('href="/contact"'), 'homepage should offer a book-a-demo route');
assert.ok(home.html.includes('href="/trust"'), 'homepage should link to the Trust Center');
assert.ok(home.html.includes('href="/regulatory-timeline"'), 'homepage should link to the textile DPP timeline');
assert.ok(home.html.includes('href="/services"'), 'navigation should expose Solutions');
assert.ok(home.html.includes('Book a demo'));
for (const audience of ['manufacturers', 'brands', 'suppliers']) assert.ok(home.html.includes(`href="/solutions/${audience}"`), `homepage should link to ${audience}`);
assert.ok(home.html.includes('name="viewport"'), 'homepage should include a responsive viewport');
assert.ok(!home.html.includes('DEVELOPMENT PREVIEW'), 'footer should not expose the development preview');
assert.ok(!home.html.includes('/visuals/textile-supply-chain.svg'));
assert.ok(!home.html.includes('/visuals/supplier-workflow.svg'));
assert.ok(!home.html.includes('/visuals/passport-mobile.svg'));
for (const industry of ['electronics', 'batteries-energy-storage', 'footwear-leather']) assert.ok(home.html.includes(`href="/industries/${industry}"`), `homepage should link to ${industry}`);


for (const [path, expected] of [
  ['/dpp', 'Build the product information behind a'],
  ['/platform', 'Digital Product Passport data'],
  ['/services', 'DPP implementation services'],
  ['/industries', 'One connected data foundation for complex supply chains.'],
  ['/how-it-works', 'A practical Digital Product Passport implementation process'],
  ['/about', 'Building clearer product data'],
  ['/pricing', 'Digital Product Passport implementation pricing'],
  ['/resources', 'Digital Product Passport'],
  ['/contact', 'Discuss a Digital Product Passport pilot'],
  ['/trust', 'Clear controls. Honest boundaries.'],
  ['/regulatory-timeline', 'Prepare early. Track the rules as they develop.'],
  ['/solutions/manufacturers', 'One record for every'],
  ['/solutions/brands', 'See what is behind'],
  ['/solutions/suppliers', 'A clear request,'],
  ['/compare/spreadsheets', 'Spreadsheets are fine,'],
  ['/dpp-readiness-checklist', 'How ready is your'],
]) {
  await page(path, expected);
}

const platformPage = await page('/platform', 'Digital Product Passport data');
assert.ok(platformPage.html.includes('From separate files to connected product information.'));
assert.ok(platformPage.html.includes('Information stays accountable.'));
const servicesPage = await page('/services', 'DPP implementation services');
assert.ok(servicesPage.html.includes('A defined piece of work, with clear responsibilities.'));
assert.ok(servicesPage.html.includes('What we need from your team'));
const industriesPage = await page('/industries', 'One connected data foundation for complex supply chains.');
assert.ok(industriesPage.html.includes('name="description"'));
assert.ok(industriesPage.html.includes('Ten industry applications. One shared platform.'));
assert.ok(industriesPage.html.includes('Textiles first. Built to carry further.'));
assert.ok(industriesPage.html.includes('solar and renewable energy and of construction products'));
for (const name of ['Textiles &amp; Apparel','Electronics','Batteries &amp; Energy Storage','Automotive &amp; Components','Furniture &amp; Wood Products','Construction Products &amp; Materials','Solar &amp; Renewable Energy','Industrial Machinery','Packaging &amp; Paper','Footwear &amp; Leather']) {
  assert.ok(industriesPage.html.includes(name) || industriesPage.html.includes(name.replaceAll('&amp;','&')), `industry directory should include ${name}`);
}
for (const [path, expected] of [
  ['/industries/textiles-apparel', 'Connect the information behind every textile product.'],
  ['/industries/electronics', 'Bring component, supplier and product records into one view.'],
  ['/industries/batteries-energy-storage', 'Structure the product information behind battery systems.'],
  ['/industries/automotive-components', 'Connect component provenance to the products that use it.'],
  ['/industries/furniture-wood', 'Connect wood, material and supplier evidence to finished products.'],
  ['/industries/construction-products', 'Bring construction product data and supporting documents together.'],
  ['/industries/solar-renewable-energy', 'Connect solar equipment records across suppliers and projects.'],
  ['/industries/industrial-machinery', 'Give machinery and component information a connected home.'],
  ['/industries/packaging-paper', 'Connect packaging materials to suppliers and product evidence.'],
  ['/industries/footwear-leather', 'Connect footwear materials, components and supplier evidence.'],
]) {
  const industryPage = await page(path, expected);
  assert.ok(industryPage.html.includes('Product foundations in the current build'));
  assert.ok(industryPage.html.includes('Implementation services'));
  assert.ok(industryPage.html.includes('Planned capabilities'));
  assert.ok(industryPage.html.includes('Digital Product Passport is one output'));
  assert.ok(industryPage.html.includes('name="description"'));
}


const resourcesPage = await page('/resources', 'Better product information starts with');
assert.ok(resourcesPage.html.includes('Explore the library'));
assert.ok(resourcesPage.html.includes('FILTER BY TOPIC'));
assert.ok(resourcesPage.html.includes('Showing'));
const resourceArticle = await page('/resources/digital-product-passport-textile-exporters', 'Digital Product Passports for textile exporters');
assert.ok(resourceArticle.html.includes('IN THIS GUIDE'));
assert.ok(resourceArticle.html.includes('Official references') || resourceArticle.html.includes('Back to all resources'));

const demo = await page('/customer-demo', 'Demo data only.');
assert.ok(demo.html.includes('does not establish authenticity'));
assert.ok(demo.html.includes('Not a certification, audit opinion or compliance guarantee'));
assert.ok(demo.html.includes('Field Overshirt'));
assert.ok(demo.html.includes('href="/passport-demo"'));
const passportDemo = await page('/passport-demo', 'Demonstration passport');
assert.ok(passportDemo.html.includes('Made with materials that matter.'));
assert.ok(passportDemo.html.includes('Fictional example data'));
assert.ok(passportDemo.html.includes('does not establish regulatory compliance'));

const signIn = await page('/sign-in', 'Welcome back');
assert.equal(signIn.response.headers.get('x-content-type-options'), 'nosniff');
assert.equal(signIn.response.headers.get('x-frame-options'), 'DENY');
assert.equal(signIn.response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
assert.equal(signIn.response.headers.get('permissions-policy'), 'camera=(), microphone=(), geolocation=()');
assert.equal(signIn.response.headers.get('cross-origin-opener-policy'), 'same-origin');
assert.match(signIn.response.headers.get('strict-transport-security') || '', /^max-age=31536000/);
assert.equal((signIn.html.match(/<label\b/g) || []).length, 2);

const unauthenticatedSession = await fetch(new URL('/api/session', baseUrl));
assert.equal(unauthenticatedSession.status, 401);
assert.equal((await unauthenticatedSession.json()).authenticated, false);

const workspaceResponse = await fetch(new URL('/workspace', baseUrl), { redirect: 'manual' });
assert.equal(workspaceResponse.status, 200);
assert.ok((await workspaceResponse.text()).includes('Workspace access unavailable'));

const signUp = await page('/sign-up', 'Create your account');
assert.ok(signUp.html.includes('Work email'));
assert.ok(signUp.html.includes('new-password'));
assert.equal((signUp.html.match(/<label\b/g) || []).length, 3);

const invalidPassport = await page('/p/not-a-valid-product-identifier', 'Passport unavailable');
assert.ok(!invalidPassport.html.includes('Demonstration passport'));
assert.ok(!invalidPassport.html.includes('AARAV TEXTILES'));

process.stdout.write('Frontend smoke tests and production security-header checks passed.\n');
