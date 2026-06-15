<?php
/**
 * Block attribute helpers — defaults from block.json, sanitization, escaping.
 *
 * @package SwiftBlock_Elements
 * @license GPL-2.0-or-later
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Plugin text domain (must match block.json textdomain).
 */
define( 'SWIFTBLOCK_ELEMENTS_TEXTDOMAIN', 'swiftblock-elements' );

/**
 * Extract attribute defaults from a built block.json file.
 *
 * @param string $block_folder Build folder name (e.g. faq-studio).
 * @return array<string, mixed>
 */
function swiftblock_elements_get_block_json_defaults( $block_folder ) {
	static $cache = array();

	$block_folder = preg_replace( '/[^a-z0-9\-]/', '', strtolower( (string) $block_folder ) );

	if ( isset( $cache[ $block_folder ] ) ) {
		return $cache[ $block_folder ];
	}

	$path = dirname( __DIR__ ) . '/build/' . $block_folder . '/block.json';

	if ( ! is_readable( $path ) ) {
		$cache[ $block_folder ] = array();
		return $cache[ $block_folder ];
	}

	// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
	$raw  = file_get_contents( $path );
	$data = json_decode( $raw, true );
	$defaults = array();

	if ( is_array( $data ) && ! empty( $data['attributes'] ) && is_array( $data['attributes'] ) ) {
		foreach ( $data['attributes'] as $key => $config ) {
			if ( is_array( $config ) && array_key_exists( 'default', $config ) ) {
				$defaults[ $key ] = $config['default'];
			}
		}
	}

	$cache[ $block_folder ] = $defaults;

	return $cache[ $block_folder ];
}

/**
 * Merge saved attributes with block.json defaults.
 *
 * @param array  $attributes   Saved block attributes.
 * @param string $block_folder Build folder name.
 * @param array  $overrides    Optional defaults that override block.json.
 * @return array<string, mixed>
 */
function swiftblock_elements_parse_block_attributes( $attributes, $block_folder, $overrides = array() ) {
	$defaults = swiftblock_elements_get_block_json_defaults( $block_folder );

	if ( ! empty( $overrides ) && is_array( $overrides ) ) {
		$defaults = array_merge( $defaults, $overrides );
	}

	if ( ! is_array( $attributes ) ) {
		$attributes = array();
	}

	return wp_parse_args( $attributes, $defaults );
}

/**
 * Sanitize a plain-text block attribute.
 *
 * @param mixed $value Raw value.
 * @return string
 */
function swiftblock_elements_sanitize_plain_text( $value ) {
	if ( ! is_string( $value ) ) {
		return '';
	}

	return sanitize_text_field( $value );
}

/**
 * Sanitize rich text allowed in block output.
 *
 * @param mixed $value Raw value.
 * @return string
 */
function swiftblock_elements_sanitize_rich_text( $value ) {
	if ( ! is_string( $value ) ) {
		return '';
	}

	return wp_kses_post( $value );
}

/**
 * Sanitize a URL attribute.
 *
 * @param mixed  $url      Raw URL.
 * @param string $fallback Fallback when invalid.
 * @return string
 */
function swiftblock_elements_sanitize_link_url( $url, $fallback = '#' ) {
	if ( ! is_string( $url ) ) {
		return $fallback;
	}

	$url = trim( $url );

	if ( '' === $url ) {
		return $fallback;
	}

	$sanitized = esc_url_raw( $url );

	return $sanitized ? $sanitized : $fallback;
}

/**
 * Resolve and sanitize block image attributes.
 *
 * @param array  $attributes Block attributes.
 * @param string $size       Image size slug.
 * @return array{id: int, url: string, alt: string}
 */
function swiftblock_elements_sanitize_image_attrs( $attributes, $size = 'large' ) {
	$image_id  = isset( $attributes['imageId'] ) ? absint( $attributes['imageId'] ) : 0;
	$image_url = '';
	$image_alt = isset( $attributes['imageAlt'] ) ? swiftblock_elements_sanitize_plain_text( $attributes['imageAlt'] ) : '';
	$size      = is_string( $size ) ? $size : 'large';

	if ( $image_id > 0 ) {
		$image_src = wp_get_attachment_image_src( $image_id, $size );

		if ( $image_src && ! empty( $image_src[0] ) ) {
			$image_url = $image_src[0];
		}

		if ( '' === $image_alt ) {
			$stored_alt = get_post_meta( $image_id, '_wp_attachment_image_alt', true );
			$image_alt  = swiftblock_elements_sanitize_plain_text( $stored_alt );
		}
	}

	if ( '' === $image_url && ! empty( $attributes['imageUrl'] ) && is_string( $attributes['imageUrl'] ) ) {
		$image_url = esc_url_raw( $attributes['imageUrl'] );
	}

	return array(
		'id'  => $image_id,
		'url' => $image_url ? $image_url : '',
		'alt' => $image_alt,
	);
}

/**
 * Echo rich text that was sanitized for storage/render.
 *
 * @param string $content Sanitized content.
 * @return void
 */
function swiftblock_elements_echo_rich_text( $content ) {
	echo wp_kses_post( $content );
}
