import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Button, PanelBody } from '@wordpress/components';

const DEVICES = [
	{ name: 'desktop', title: __( 'Desktop', 'swiftblock-elements' ) },
	{ name: 'tablet', title: __( 'Tablet', 'swiftblock-elements' ) },
	{ name: 'mobile', title: __( 'Phone', 'swiftblock-elements' ) },
];

/**
 * Hook for responsive editor preview device state.
 *
 * @return {{previewDevice: string, setPreviewDevice: Function, previewClassName: string}}
 */
export function usePreviewDevice() {
	const [ previewDevice, setPreviewDevice ] = useState( 'desktop' );

	return {
		previewDevice,
		setPreviewDevice,
		previewClassName:
			previewDevice !== 'desktop' ? ` is-editor-preview-${ previewDevice }` : '',
	};
}

/**
 * Sidebar panel with desktop / tablet / phone preview tabs.
 *
 * @param {Object}   props
 * @param {string}   props.previewDevice Active device.
 * @param {Function} props.onChange        Device change handler.
 */
export function ResponsivePreviewPanel( { previewDevice, onChange } ) {
	return (
		<PanelBody
			title={ __( 'Responsive Preview', 'swiftblock-elements' ) }
			initialOpen={ true }
		>
			<p className="swiftblock-responsive-panel__help">
				{ __(
					'Choose a device to edit and preview sizes in the canvas. Phone and tablet values of 0 inherit from the larger breakpoint.',
					'swiftblock-elements'
				) }
			</p>
			<div className="swiftblock-device-preview-tabs">
				{ DEVICES.map( ( device ) => (
					<Button
						key={ device.name }
						variant={ previewDevice === device.name ? 'primary' : 'secondary' }
						onClick={ () => onChange( device.name ) }
					>
						{ device.title }
					</Button>
				) ) }
			</div>
		</PanelBody>
	);
}

export { DEVICES };
