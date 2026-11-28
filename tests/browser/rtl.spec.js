/**
 * Right to left and Arabic (1.4.0). The dev site switches to Arabic with the
 * draft translation for this file (bin/language.sh ar) and back afterwards
 * (bin/language.sh off, also run by bin/addons.sh on after a cut-off run).
 * Checks the direction, what mirrors and what doesn't, text people write in
 * the other direction, and the Arabic fonts; screenshots of the main views in
 * Arabic, light and dark, 1366 and 390 px.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { test, expect } from './offline.js';
import { APP, signIn, unique, wpEval } from './helpers.js';

const BASE = process.env.NOVAWORK_URL || 'http://novawork.local';
const DRAFT = 'build/i18n/novawork-ar.po';
const lang = ( ...args ) => execFileSync( 'bash', [ 'bin/language.sh', ...args ], { stdio: 'inherit' } );
let title = '';

test.describe.configure( { mode: 'serial' } );

test.beforeAll( () => {
	// A gate that skips isn't a gate: without the draft the run fails and says where it is.
	if ( ! existsSync( DRAFT ) ) {
		throw new Error( 'The Arabic draft is missing: copy ~/novawork-pro/docs/novawork-ar.po to build/i18n/novawork-ar.po.' );
	}
	lang( 'ar' );
	// A task whose title is English, in the Arabic workspace (mixed text).
	title = unique( 'English title, with commas.' );
	wpEval( `wp_set_current_user( get_user_by( 'login', 'alex' )->ID ); NovaWork\\Api::create_task( get_current_user_id(), array( 'title' => '${ title }', 'status' => 'now', 'assignees' => array( get_current_user_id() ) ) );` );
} );

test.afterAll( () => {
	wpEval( `global $wpdb; foreach ( $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i WHERE title LIKE %s', NovaWork\\Data\\Db::table( 'tasks' ), 'E2E %' ) ) as $id ) { ( new NovaWork\\Data\\TaskRepository() )->delete( (int) $id ); }` );
	lang( 'off', '--quiet' );
} );

/** Open the app at a view, signed in, with the theme and size given. */
async function open( browser, view, { width = 1366, height = 900, dark = false } = {} ) {
	const ctx = await browser.newContext( { viewport: { width, height }, colorScheme: dark ? 'dark' : 'light', ...( width < 720 ? { isMobile: true, hasTouch: true } : {} ) } );
	await signIn( ctx, 'A' );
	const page = await ctx.newPage();
	const errors = [];
	page.on( 'pageerror', ( e ) => errors.push( e.message ) );
	await page.goto( BASE + APP + '#' + view );
	await page.waitForFunction( () => !! ( window.novawork && window.novawork.app ) );
	return { ctx, page, errors };
}

test( 'the workspace is right to left in Arabic: direction, tabs, board, chat, icons and mixed text', async ( { browser } ) => {
	const { ctx, page, errors } = await open( browser, 'focus' );
	await expect( page.locator( 'html' ) ).toHaveAttribute( 'dir', 'rtl' );
	await expect( page.locator( 'html' ) ).toHaveAttribute( 'lang', 'ar' );
	// The mirrored stylesheet is the one loaded.
	expect( await page.evaluate( () => [ ...document.querySelectorAll( 'link[rel=stylesheet]' ) ].some( ( l ) => /app-[^/]+-rtl\.css/.test( l.href ) ) ) ).toBe( true );

	// The tab indicator sits under the active tab.
	await page.waitForTimeout( 500 );
	const tab = await page.locator( '.nw-tabs:not(.nw-seg) .nw-tab.nw-on' ).first().boundingBox();
	const ind = await page.locator( '.nw-tabs:not(.nw-seg) .nw-ind' ).first().boundingBox();
	expect( Math.abs( tab.x - ind.x ) ).toBeLessThan( 3 );
	expect( Math.abs( tab.x + tab.width - ( ind.x + ind.width ) ) ).toBeLessThan( 3 );

	// Dates and numbers in Latin digits, as WordPress's Arabic writes them.
	expect( await page.evaluate( () => /[\u0660-\u0669]/.test( document.body.innerText ) ) ).toBe( false );
	// One-line titles keep their own element and direction, so English ones are cut at their end.
	expect( await page.locator( '.nw-row .nw-grow[dir="auto"]' ).evaluateAll( ( all ) => all.length > 0 && all.every( ( el ) => /[A-Za-z]/.test( el.textContent ) ? 'ltr' === getComputedStyle( el ).direction : true ) ) ).toBe( true );

	// The English title keeps its own direction inside the Arabic page.
	const card = page.locator( '.nw-t', { hasText: title } ).first();
	await expect( card ).toHaveAttribute( 'dir', 'auto' );
	expect( await card.evaluate( ( el ) => getComputedStyle( el ).direction ) ).toBe( 'ltr' );

	// Direction icons are mirrored; others aren't.
	await page.locator( '#nw-chat-btn' ).click();
	const send = page.locator( '#nw-chat .nw-ic-dir' ).first();
	await expect( send ).toBeVisible();
	expect( await send.evaluate( ( el ) => getComputedStyle( el ).transform ) ).toMatch( /^matrix\(-1,/ );
	expect( await page.locator( '#nw-bell-btn .nw-ic' ).first().evaluate( ( el ) => getComputedStyle( el ).transform ) ).toBe( 'none' );

	// The chat docks on the reading side's end: the left; its button offers the right.
	const chat = await page.locator( '#nw-chat' ).boundingBox();
	expect( chat.x ).toBeLessThan( 1366 / 2 );
	await expect( page.locator( '#nw-chat-dock' ) ).toHaveAttribute( 'aria-label', 'تثبيت على اليمين' );
	await page.waitForTimeout( 600 ); // The page makes room for the docked chat (a short transition).
	await page.screenshot( { path: 'build/browser/rtl-chat-1366.png' } );
	await page.locator( '#nw-chat-btn' ).click();

	// The Board starts on the right: Now is the rightmost column.
	await page.goto( BASE + APP + '#board' );
	await page.locator( '.nw-board > section' ).first().waitFor();
	const cols = await page.locator( '.nw-board > section' ).evaluateAll( ( all ) => all.map( ( c ) => c.getBoundingClientRect().x ) );
	expect( cols[ 0 ] ).toBeGreaterThan( cols[ cols.length - 1 ] );
	await page.screenshot( { path: 'build/browser/rtl-board-1366.png' } );

	// Arabic text uses the bundled Arabic fonts, from this site.
	const fonts = await page.evaluate( async () => {
		await document.fonts.ready;
		return performance.getEntriesByType( 'resource' ).map( ( r ) => r.name ).filter( ( n ) => n.endsWith( '.woff2' ) );
	} );
	expect( fonts.some( ( f ) => f.includes( '/assets/fonts/noto-sans-arabic-var.woff2' ) || f.includes( '/assets/fonts/ibm-plex-sans-arabic-' ) ) ).toBe( true );
	expect( fonts.every( ( f ) => f.startsWith( BASE ) ) ).toBe( true );
	expect( errors ).toEqual( [] );
	await ctx.close();
} );

test( 'the Roadmap runs right to left: today on the right, later dates to the left', async ( { browser } ) => {
	const { ctx, page, errors } = await open( browser, 'roadmap' );
	const line = page.locator( '.nw-tl-today-line' ).first();
	await line.waitFor();
	// A later month's tick sits left of an earlier one.
	const ticks = await page.locator( '.nw-mtick' ).evaluateAll( ( all ) => all.slice( 0, 3 ).map( ( t ) => t.getBoundingClientRect().x ) );
	expect( ticks[ 1 ] ).toBeLessThan( ticks[ 0 ] );
	await expect( line ).toBeInViewport();
	// A project's goal (people write it) keeps its own direction.
	const goals = page.locator( '.nw-proj p[dir="auto"]' );
	if ( await goals.count() ) {
		expect( await goals.first().evaluate( ( el ) => /^[A-Za-z]/.test( el.textContent.trim() ) ? getComputedStyle( el ).direction : 'ltr' ) ).toBe( 'ltr' );
	}
	await page.screenshot( { path: 'build/browser/rtl-roadmap-1366.png' } );
	expect( errors ).toEqual( [] );
	await ctx.close();
} );

test( 'screenshots in Arabic: the main views, light and dark, 1366 and 390', async ( { browser } ) => {
	for ( const dark of [ false, true ] ) {
		for ( const width of [ 1366, 390 ] ) {
			const tag = `${ width }${ dark ? '-dark' : '' }`;
			const { ctx, page, errors } = await open( browser, 'focus', { width, height: width < 720 ? 844 : 900, dark } );
			await page.waitForTimeout( 400 );
			await page.screenshot( { path: `build/browser/rtl-focus-${ tag }.png` } );
			for ( const view of [ 'board', 'roadmap', 'time', 'decisions' ] ) {
				await page.goto( BASE + APP + '#' + view );
				await page.waitForTimeout( 500 );
				await page.screenshot( { path: `build/browser/rtl-${ view }-${ tag }.png` } );
			}
			// The bell, and a task's dialog.
			await page.goto( BASE + APP + '#focus' );
			await page.locator( '#nw-bell-btn' ).click();
			await page.waitForTimeout( 300 );
			await page.screenshot( { path: `build/browser/rtl-bell-${ tag }.png` } );
			await page.keyboard.press( 'Escape' );
			await page.goto( BASE + APP + '#board' );
			await page.locator( '.nw-card', { hasText: title } ).first().click();
			await page.locator( '#nw-f-title' ).waitFor();
			await page.screenshot( { path: `build/browser/rtl-task-${ tag }.png` } );
			expect( errors ).toEqual( [] );
			await ctx.close();
		}
	}
	// The sign-in page, signed out.
	for ( const width of [ 1366, 390 ] ) {
		const ctx = await browser.newContext( { viewport: { width, height: width < 720 ? 844 : 900 } } );
		const page = await ctx.newPage();
		await page.goto( BASE + APP );
		await expect( page.locator( 'html' ) ).toHaveAttribute( 'dir', 'rtl' );
		await expect( page.locator( 'input[type=password]' ).first() ).toBeVisible();
		await page.screenshot( { path: `build/browser/rtl-signin-${ width }.png` } );
		await ctx.close();
	}
	// The settings screen (wp-admin stays light).
	for ( const width of [ 1366, 390 ] ) {
		const ctx = await browser.newContext( { viewport: { width, height: 900 } } );
		const [ user, pass ] = ( process.env.NOVAWORK_ADMIN || 'admin:admin' ).split( ':' );
		await ctx.addCookies( [ { name: 'wordpress_test_cookie', value: 'WP Cookie check', url: BASE } ] );
		await ctx.request.post( BASE + '/wp-login.php', { form: { log: user, pwd: pass, testcookie: '1' }, maxRedirects: 0 } );
		const page = await ctx.newPage();
		await page.goto( BASE + '/wp-admin/admin.php?page=novawork-settings' );
		await expect( page.locator( 'html' ) ).toHaveAttribute( 'dir', 'rtl' );
		await page.screenshot( { path: `build/browser/rtl-settings-${ width }.png` } );
		await ctx.close();
	}
} );
