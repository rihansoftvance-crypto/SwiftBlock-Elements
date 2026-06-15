/**
 * Sanitize a hex color value with optional transparent support.
 *
 * @param {string} value       Raw color value.
 * @param {string} defaultColor Fallback color.
 * @return {string}
 */
export function sanitizeColor( value, defaultColor ) {
	if ( value && typeof value === 'string' ) {
		if ( value.toLowerCase() === 'transparent' ) {
			return 'transparent';
		}
		if ( /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test( value ) ) {
			return value;
		}
	}
	return defaultColor;
}

/**
 * Sanitize spacing (0 inherits on smaller breakpoints).
 *
 * @param {number} value    Raw value.
 * @param {number} fallback Fallback.
 * @param {number} min      Minimum.
 * @param {number} max      Maximum.
 * @return {number}
 */
export function sanitizeSpacing( value, fallback, min = 0, max = 120 ) {
	const parsed = parseInt( value, 10 );
	if ( Number.isNaN( parsed ) ) {
		return fallback;
	}
	if ( parsed === 0 ) {
		return 0;
	}
	return Math.min( max, Math.max( min, parsed ) );
}

/**
 * Sanitize font size (10–72px).
 *
 * @param {number} value    Raw value.
 * @param {number} fallback Fallback.
 * @return {number}
 */
export function sanitizeFontSize( value, fallback ) {
	return sanitizeSpacing( value, fallback, 10, 72 );
}

/**
 * Build responsive CSS custom properties for editor preview.
 *
 * @param {Object}   attributes Block attributes.
 * @param {Object[]} fields     Field definitions.
 * @param {string}   device     desktop | tablet | mobile
 * @return {Object}
 */
export function buildResponsivePreviewStyles( attributes, fields, device = 'desktop' ) {
	const styles = {};

	fields.forEach( ( field ) => {
		const sanitize = field.isFont ? sanitizeFontSize : sanitizeSpacing;
		const min = field.isFont ? 10 : ( field.min ?? 0 );
		const max = field.isFont ? 72 : ( field.max ?? 120 );
		const desktop = sanitize( attributes[ field.key ], field.default, min, max );
		const tablet = sanitize( attributes[ `${ field.key }Tablet` ], 0, min, max );
		const mobile = sanitize( attributes[ `${ field.key }Mobile` ], 0, min, max );

		let value = desktop;
		if ( device === 'tablet' && tablet > 0 ) {
			value = tablet;
		}
		if ( device === 'mobile' ) {
			if ( mobile > 0 ) {
				value = mobile;
			} else if ( tablet > 0 ) {
				value = tablet;
			}
		}

		styles[ `--sb-${ field.cssVar }` ] = `${ value }px`;
	} );

	return styles;
}

/**
 * Append responsive CSS variables for server inline styles.
 *
 * @param {Object}   attributes Block attributes.
 * @param {Object[]} fields     Field definitions.
 * @return {Object}
 */
export function buildResponsiveCssVars( attributes, fields ) {
	const vars = {};

	fields.forEach( ( field ) => {
		const sanitize = field.isFont ? sanitizeFontSize : sanitizeSpacing;
		const min = field.isFont ? 10 : ( field.min ?? 0 );
		const max = field.isFont ? 72 : ( field.max ?? 120 );
		const desktop = sanitize( attributes[ field.key ], field.default, min, max );
		const tablet = sanitize( attributes[ `${ field.key }Tablet` ], 0, min, max );
		const mobile = sanitize( attributes[ `${ field.key }Mobile` ], 0, min, max );

		vars[ `--sb-${ field.cssVar }` ] = `${ desktop }px`;
		if ( tablet > 0 ) {
			vars[ `--sb-${ field.cssVar }-tablet` ] = `${ tablet }px`;
		}
		if ( mobile > 0 ) {
			vars[ `--sb-${ field.cssVar }-mobile` ] = `${ mobile }px`;
		}
	} );

	return vars;
}
