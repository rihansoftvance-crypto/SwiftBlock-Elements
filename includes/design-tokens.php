<?php
/**
 * Shared design token defaults (keep in sync with src/shared/design-tokens.js).
 *
 * @package SwiftBlock_Elements
 * @license GPL-2.0-or-later
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Return a design token value by key.
 *
 * @param string $group Token group: color, spacing, radius, typography.
 * @param string $key   Token key within the group.
 * @return string|int|null
 */
function swiftblock_elements_token( $group, $key ) {
	static $tokens = null;

	if ( null === $tokens ) {
		$tokens = array(
			'color'      => array(
				'section_bg'    => '#f7f5f2',
				'container_bg'  => '#ffffff',
				'card_bg'       => '#f3f4f6',
				'heading'       => '#111827',
				'text'          => '#374151',
				'muted'         => '#6b7280',
				'accent'        => '#2b7fff',
				'dark_surface'  => '#1e1e1e',
				'badge_bg'      => '#111827',
				'badge_text'    => '#ffffff',
				'button_bg'     => '#f3f4f6',
				'button_text'   => '#111827',
				'button_border' => '#cbd5e1',
			),
			'spacing'    => array(
				'section_padding_y'        => 48,
				'section_padding_y_mobile' => 32,
				'section_padding_x'        => 24,
				'section_padding_x_mobile' => 16,
				'container_padding'        => 48,
				'container_padding_mobile' => 32,
				'card_padding'             => 24,
				'card_padding_mobile'      => 20,
				'gap'                      => 20,
				'gap_mobile'               => 16,
				'column_gap'               => 48,
				'column_gap_mobile'        => 32,
			),
			'radius'     => array(
				'sm'   => 8,
				'md'   => 20,
				'lg'   => 28,
				'pill' => 999,
			),
			'typography' => array(
				'heading'       => 40,
				'heading_lg'    => 48,
				'description'   => 16,
				'content'       => 16,
				'content_lg'    => 22,
				'name'          => 16,
				'designation'   => 14,
			),
		);
	}

	if ( ! isset( $tokens[ $group ][ $key ] ) ) {
		return null;
	}

	return $tokens[ $group ][ $key ];
}

/**
 * Shorthand for color tokens.
 *
 * @param string $key Color token key.
 * @return string
 */
function swiftblock_elements_color_token( $key ) {
	$value = swiftblock_elements_token( 'color', $key );

	return is_string( $value ) ? $value : '';
}

/**
 * Shorthand for spacing tokens.
 *
 * @param string $key Spacing token key.
 * @return int
 */
function swiftblock_elements_spacing_token( $key ) {
	$value = swiftblock_elements_token( 'spacing', $key );

	return is_int( $value ) ? $value : 0;
}

/**
 * Shorthand for typography tokens.
 *
 * @param string $key Typography token key.
 * @return int
 */
function swiftblock_elements_typography_token( $key ) {
	$value = swiftblock_elements_token( 'typography', $key );

	return is_int( $value ) ? $value : 0;
}

/**
 * Resolve slider container width (supports legacy containerMaxWidth).
 *
 * @param array $attributes Block attributes.
 * @return int
 */
function swiftblock_elements_resolve_slider_container_width( $attributes ) {
	if ( ! empty( $attributes['containerWidth'] ) ) {
		$custom = isset( $attributes['customContainerWidth'] )
			? $attributes['customContainerWidth']
			: 1280;

		return swiftblock_elements_get_container_width(
			$attributes['containerWidth'],
			$custom
		);
	}

	if ( isset( $attributes['containerMaxWidth'] ) ) {
		$legacy = absint( $attributes['containerMaxWidth'] );

		if ( $legacy >= 600 && $legacy <= 1920 ) {
			return $legacy;
		}
	}

	return 1280;
}
