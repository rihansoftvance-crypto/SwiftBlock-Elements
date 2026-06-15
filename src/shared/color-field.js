import { __ } from '@wordpress/i18n';
import { Button, ColorPalette, TextControl } from '@wordpress/components';
import { sanitizeColor } from './responsive-styles';

/**
 * Color picker with hex input and optional transparent toggle.
 *
 * @param {Object}   props
 * @param {string}   props.label
 * @param {string}   props.value
 * @param {string}   props.defaultColor
 * @param {Function} props.onChange
 * @param {boolean}  props.allowTransparent
 */
export default function ColorField( {
	label,
	value,
	defaultColor,
	onChange,
	allowTransparent = true,
} ) {
	const resolved = sanitizeColor( value, defaultColor );
	const paletteValue = resolved === 'transparent' ? undefined : resolved;

	const handleTextChange = ( next ) => {
		if ( ! next || typeof next !== 'string' ) {
			onChange( defaultColor );
			return;
		}
		const trimmed = next.trim();
		if ( trimmed.toLowerCase() === 'transparent' ) {
			onChange( 'transparent' );
			return;
		}
		if ( /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test( trimmed ) ) {
			onChange( trimmed );
			return;
		}
		onChange( resolved );
	};

	return (
		<div className="swiftblock-color-field">
			<p className="components-base-control__label">{ label }</p>
			<ColorPalette
				value={ paletteValue }
				onChange={ ( next ) => onChange( sanitizeColor( next, defaultColor ) ) }
				clearable={ false }
			/>
			<div className="swiftblock-color-field__actions">
				<TextControl
					label={ __( 'Custom color code', 'swiftblock-elements' ) }
					value={ resolved === 'transparent' ? 'transparent' : resolved }
					placeholder="#ffffff"
					onChange={ handleTextChange }
					__nextHasNoMarginBottom
				/>
				{ allowTransparent && (
					<Button variant="secondary" onClick={ () => onChange( 'transparent' ) }>
						{ __( 'Transparent', 'swiftblock-elements' ) }
					</Button>
				) }
			</div>
		</div>
	);
}
