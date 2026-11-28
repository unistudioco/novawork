/**
 * A member's own language (Profile → Language) decides the workspace's
 * direction (1.4.0), whatever the site's: Arabic for one member gets the
 * right-to-left page and stylesheet; English for another gets left to right.
 * WordPress's Arabic core language pack must be installed on the dev site.
 */
import { test, expect } from './offline.js';
import { APP, signIn, wpEval } from './helpers.js';

const BASE = process.env.NOVAWORK_URL || 'http://novawork.local';
let saved = '';

test.beforeAll( () => {
	saved = wpEval( "$u = get_user_by( 'login', 'alex' ); echo wp_json_encode( array( get_user_meta( $u->ID, 'locale', true ), get_option( 'WPLANG' ) ) );" ).trim();
} );

test.afterAll( () => {
	const [ locale ] = JSON.parse( saved );
	wpEval( `$u = get_user_by( 'login', 'alex' ); ${ locale ? `update_user_meta( $u->ID, 'locale', ${ JSON.stringify( locale ) } );` : "delete_user_meta( $u->ID, 'locale' );" }` );
} );

for ( const [ locale, dir ] of [ [ 'ar', 'rtl' ], [ 'en_US', 'ltr' ] ] ) {
	test( `a member whose language is ${ locale } gets a ${ dir } workspace, whatever the site's language`, async ( { browser } ) => {
		wpEval( `$u = get_user_by( 'login', 'alex' ); update_user_meta( $u->ID, 'locale', '${ locale }' );` );
		const ctx = await browser.newContext( { viewport: { width: 1366, height: 900 } } );
		await signIn( ctx, 'A' );
		const page = await ctx.newPage();
		await page.goto( BASE + APP + '#focus' );
		await page.waitForFunction( () => !! ( window.novawork && window.novawork.app ) );
		expect( ( await page.locator( 'html' ).getAttribute( 'dir' ) ) || 'ltr' ).toBe( dir );
		const sheets = await page.evaluate( () => [ ...document.querySelectorAll( 'link[rel=stylesheet]' ) ].map( ( l ) => l.href ).filter( ( h ) => /\/assets\/dist\/assets\/app-/.test( h ) ) );
		expect( sheets.length ).toBe( 1 );
		expect( /-rtl\.css/.test( sheets[ 0 ] ) ).toBe( dir === 'rtl' );
		await ctx.close();
	} );
}
