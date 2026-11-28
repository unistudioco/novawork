/**
 * A Vite plugin that writes a right-to-left copy of each CSS file the build
 * emits, beside it: app-1a2b.css → app-1a2b-rtl.css (1.4.0). WordPress loads
 * that file instead on a right-to-left site, because
 * Assets::register_bundle() adds wp_style_add_data( $handle, 'rtl', 'replace' )
 * whenever the -rtl file exists.
 *
 * The copy is made by rtlcss (MIT, a development dependency) from the built
 * CSS, so the source CSS (including the prototype's ported values) is never
 * mirrored by hand. A rule that must not flip carries `/*! rtl:ignore *\/`
 * (the "!" keeps it through minification). What a generator can't know goes
 * in a hand-fix file per entry, appended after the generated rules:
 * rtl( { extra: { app: 'assets/src/css/additions-rtl.css' } } ).
 *
 * It ships with the plugin because vite.config.js imports it, and an add-on
 * built the same way can use it too.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import rtlcss from 'rtlcss';

/**
 * @param {{ extra?: Record<string, string> }} [options] Hand fixes by entry name.
 */
export function rtl( options = {} ) {
	const extra = options.extra || {};
	return {
		name: 'novawork-rtl',
		generateBundle( _options, bundle ) {
			// Which entry each CSS file belongs to (for its hand fixes).
			const owner = new Map();
			for ( const chunk of Object.values( bundle ) ) {
				if ( chunk.type === 'chunk' && chunk.isEntry && chunk.viteMetadata ) {
					for ( const css of chunk.viteMetadata.importedCss || [] ) {
						owner.set( css, chunk.name );
					}
				}
			}
			for ( const asset of Object.values( bundle ) ) {
				if ( asset.type !== 'asset' || ! asset.fileName.endsWith( '.css' ) || asset.fileName.endsWith( '-rtl.css' ) ) {
					continue;
				}
				let css = rtlcss.process( String( asset.source ) );
				const fix = extra[ owner.get( asset.fileName ) ];
				if ( fix ) {
					css += '\n' + readFileSync( resolve( process.cwd(), fix ), 'utf8' );
				}
				this.emitFile( { type: 'asset', fileName: asset.fileName.replace( /\.css$/, '-rtl.css' ), source: css } );
			}
		},
	};
}
