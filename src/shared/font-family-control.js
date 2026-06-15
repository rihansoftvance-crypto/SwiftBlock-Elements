import { useEffect, useMemo, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { ComboboxControl, Spinner } from '@wordpress/components';

const SYSTEM_FONTS = [
	{ label: __( 'System UI', 'swiftblock-elements' ), value: 'system-ui, sans-serif' },
	{ label: __( 'Arial', 'swiftblock-elements' ), value: 'Arial, Helvetica, sans-serif' },
	{ label: __( 'Georgia', 'swiftblock-elements' ), value: 'Georgia, serif' },
	{
		label: __( 'Times New Roman', 'swiftblock-elements' ),
		value: '"Times New Roman", Times, serif',
	},
	{ label: __( 'Verdana', 'swiftblock-elements' ), value: 'Verdana, sans-serif' },
	{
		label: __( 'Trebuchet MS', 'swiftblock-elements' ),
		value: '"Trebuchet MS", sans-serif',
	},
];

const GOOGLE_CATEGORY_FALLBACKS = {
	'Sans Serif': 'sans-serif',
	Serif: 'serif',
	Monospace: 'monospace',
	Handwriting: 'cursive',
	Display: 'sans-serif',
};

let googleFontsCache = null;

/**
 * Fetch Google Fonts catalog from public metadata endpoint (editor only).
 *
 * @return {Promise<Array>}
 */
async function fetchGoogleFonts() {
	if ( googleFontsCache ) {
		return googleFontsCache;
	}

	try {
		const response = await fetch( 'https://fonts.google.com/metadata/fonts', {
			credentials: 'omit',
		} );
		if ( ! response.ok ) {
			return [];
		}
		const text = ( await response.text() ).replace( /^\)\]\}'\n?/, '' );
		const data = JSON.parse( text );
		googleFontsCache = ( data?.familyMetadataList || [] )
			.map( ( family ) => ( {
				label: family.family,
				value: `"${ family.family }", ${ GOOGLE_CATEGORY_FALLBACKS[ family.category ] || 'sans-serif' }`,
			} ) )
			.sort( ( a, b ) => a.label.localeCompare( b.label ) );
		return googleFontsCache;
	} catch {
		return [];
	}
}

function getGoogleFontName( fontFamily ) {
	if ( ! fontFamily || typeof fontFamily !== 'string' ) {
		return '';
	}
	const match = fontFamily.match(
		/^"([^"]+)",\s*(?:sans-serif|serif|monospace|cursive|fantasy)$/i
	);
	return match ? match[ 1 ] : '';
}

function loadGoogleFontInEditor( fontName ) {
	if ( ! fontName ) {
		return;
	}
	const handle = `swiftblock-gf-${ fontName.replace( /\s+/g, '-' ).toLowerCase() }`;
	const href = `https://fonts.googleapis.com/css2?family=${ encodeURIComponent( fontName ).replace( /%20/g, '+' ) }:wght@400;500;600;700&display=swap`;
	const documents = [ document ];
	try {
		if ( window.parent?.document && window.parent.document !== document ) {
			documents.push( window.parent.document );
		}
	} catch {
		// Cross-origin parent; skip.
	}
	documents.forEach( ( doc ) => {
		if ( ! doc?.head || doc.getElementById( handle ) ) {
			return;
		}
		const link = doc.createElement( 'link' );
		link.id = handle;
		link.rel = 'stylesheet';
		link.href = href;
		doc.head.appendChild( link );
	} );
}

/**
 * Font family combobox with system fonts and Google Fonts metadata.
 *
 * @param {Object}   props
 * @param {string}   props.label
 * @param {string}   props.value
 * @param {Function} props.onChange
 */
export default function FontFamilyControl( { label, value, onChange } ) {
	const [ googleFonts, setGoogleFonts ] = useState( [] );
	const [ loading, setLoading ] = useState( true );

	useEffect( () => {
		let active = true;
		fetchGoogleFonts().then( ( fonts ) => {
			if ( active ) {
				setGoogleFonts( fonts );
				setLoading( false );
			}
		} );
		return () => {
			active = false;
		};
	}, [] );

	useEffect( () => {
		loadGoogleFontInEditor( getGoogleFontName( value ) );
	}, [ value ] );

	const options = useMemo( () => [ ...SYSTEM_FONTS, ...googleFonts ], [ googleFonts ] );

	return (
		<div className="swiftblock-font-family-control">
			<ComboboxControl
				__nextHasNoMarginBottom
				label={ label || __( 'Font Family', 'swiftblock-elements' ) }
				help={
					loading
						? __( 'Loading Google Fonts…', 'swiftblock-elements' )
						: __( 'Search system or Google fonts.', 'swiftblock-elements' )
				}
				value={ value }
				options={ options }
				onChange={ ( next ) => next && onChange( next ) }
			/>
			{ loading && (
				<div className="swiftblock-font-family-control__loading">
					<Spinner />
				</div>
			) }
		</div>
	);
}
