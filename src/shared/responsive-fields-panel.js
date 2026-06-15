import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl } from '@wordpress/components';
import { sanitizeFontSize, sanitizeSpacing } from './responsive-styles';
import { DEVICES } from './responsive-preview';

/**
 * Responsive range controls for typography and spacing fields.
 *
 * @param {Object}   props
 * @param {string}   props.title
 * @param {Object[]} props.fields
 * @param {Object}   props.attributes
 * @param {Function} props.setAttributes
 * @param {string}   props.previewDevice
 * @param {boolean}  props.initialOpen
 */
export default function ResponsiveFieldsPanel( {
	title,
	fields,
	attributes,
	setAttributes,
	previewDevice = 'desktop',
	initialOpen = false,
} ) {
	const device = DEVICES.find( ( item ) => item.name === previewDevice ) || DEVICES[ 0 ];

	return (
		<PanelBody title={ title } initialOpen={ initialOpen }>
			<p className="swiftblock-responsive-panel__device">
				{ __( 'Editing:', 'swiftblock-elements' ) }{ ' ' }
				<strong>{ device.title }</strong>
			</p>
			{ fields.map( ( field ) => {
				const attrKey =
					previewDevice === 'tablet'
						? `${ field.key }Tablet`
						: previewDevice === 'mobile'
							? `${ field.key }Mobile`
							: field.key;
				const sanitize = field.isFont ? sanitizeFontSize : sanitizeSpacing;
				const min = field.isFont ? 10 : ( field.min ?? 0 );
				const max = field.isFont ? 72 : ( field.max ?? 120 );
				const fallback = previewDevice === 'desktop' ? field.default : 0;
				const current = sanitize( attributes[ attrKey ], fallback, min, max );

				return (
					<RangeControl
						key={ attrKey }
						label={ field.label }
						value={ current }
						onChange={ ( next ) => setAttributes( { [ attrKey ]: next ?? 0 } ) }
						min={ min }
						max={ max }
						__nextHasNoMarginBottom
					/>
				);
			} ) }
		</PanelBody>
	);
}
