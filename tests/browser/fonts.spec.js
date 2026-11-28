/**
 * The Arabic fonts (1.4.0) are bundled with an Arabic unicode-range: a page
 * with no Arabic text never downloads them. Checked on the sign-in page,
 * signed out, in the site's own language (no workspace data on it).
 */
import { test, expect } from './offline.js';
import { APP } from './helpers.js';

const BASE = process.env.NOVAWORK_URL || 'http://novawork.local';

test( 'a page without Arabic text requests no Arabic font', async ( { browser } ) => {
	const ctx = await browser.newContext( { viewport: { width: 1366, height: 900 } } );
	const page = await ctx.newPage();
	const fonts = [];
	page.on( 'request', ( r ) => r.url().endsWith( '.woff2' ) && fonts.push( r.url() ) );
	await page.goto( BASE + APP );
	await expect( page.locator( 'input[type=password]' ).first() ).toBeVisible();
	await page.evaluate( () => document.fonts.ready );
	expect( await page.evaluate( () => /[\u0600-\u06FF]/.test( document.body.innerText ) ) ).toBe( false );
	expect( fonts.filter( ( f ) => /arabic/i.test( f ) ) ).toEqual( [] );
	await ctx.close();
} );
