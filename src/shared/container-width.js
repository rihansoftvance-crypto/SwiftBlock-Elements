import { CONTAINER_WIDTH_PRESETS, DEFAULT_CONTAINER_WIDTH } from './design-tokens';

/**
 * Resolve container max-width in pixels from preset or custom value.
 *
 * @param {string} preset       Preset slug.
 * @param {number} customWidth  Custom width when preset is "custom".
 * @return {number}
 */
export function getContainerWidth( preset, customWidth ) {
	if ( CONTAINER_WIDTH_PRESETS[ preset ] ) {
		return CONTAINER_WIDTH_PRESETS[ preset ];
	}
	if ( preset === 'custom' ) {
		const width = parseInt( customWidth, 10 );
		if ( Number.isNaN( width ) ) {
			return CONTAINER_WIDTH_PRESETS[ DEFAULT_CONTAINER_WIDTH ];
		}
		return Math.min( 1920, Math.max( 600, width ) );
	}
	return CONTAINER_WIDTH_PRESETS[ DEFAULT_CONTAINER_WIDTH ];
}
