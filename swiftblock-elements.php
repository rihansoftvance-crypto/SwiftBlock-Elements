<?php
/**
 * Plugin Name:       SwiftBlock Elements
 * Plugin URI:        https://wordpress.org/plugins/swiftblock-elements/
 * Description:       Professional Gutenberg blocks for testimonials, pricing, and FAQ sections with responsive controls.
 * Version:           0.2.0
 * Requires at least: 6.8
 * Requires PHP:      7.4
 * Author:            johirrihan
 * Author URI:        https://profiles.wordpress.org/johirrihan/
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       swiftblock-elements
 *
 * SwiftBlock Elements is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 2 of the License, or
 * (at your option) any later version.
 *
 * SwiftBlock Elements is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * @package SwiftBlock_Elements
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/includes/design-tokens.php';
require_once __DIR__ . '/includes/block-helpers.php';

/**
 * Load plugin text domain for translations.
 *
 * @return void
 */
function swiftblock_elements_load_textdomain() {
	load_plugin_textdomain(
		'swiftblock-elements',
		false,
		dirname( plugin_basename( __FILE__ ) ) . '/languages'
	);
}
add_action( 'init', 'swiftblock_elements_load_textdomain' );

/**
 * Sanitize hex color with fallback.
 *
 * @param string $color    Raw color.
 * @param string $fallback Fallback color.
 * @return string
 */
function swiftblock_elements_sanitize_hex( $color, $fallback ) {
	if ( 'transparent' === $color ) {
		return 'transparent';
	}

	$sanitized = sanitize_hex_color( $color );

	return $sanitized ? $sanitized : $fallback;
}

/**
 * Sanitize font size (10–72px).
 *
 * @param mixed $size     Raw size.
 * @param int   $fallback Fallback size.
 * @return int
 */
function swiftblock_elements_sanitize_font_size( $size, $fallback ) {
	$size = absint( $size );

	if ( $size < 10 || $size > 72 ) {
		return $fallback;
	}

	return $size;
}

/**
 * Sanitize spacing size (0–120px). Zero means inherit on smaller breakpoints.
 *
 * @param mixed $size     Raw size.
 * @param int   $fallback Fallback size.
 * @return int
 */
function swiftblock_elements_sanitize_spacing( $size, $fallback ) {
	$size = absint( $size );

	if ( 0 === $size ) {
		return 0;
	}

	if ( $size < 4 || $size > 120 ) {
		return $fallback;
	}

	return $size;
}

/**
 * Append responsive CSS custom properties to a style string.
 *
 * @param array  $parts      Style parts to append to.
 * @param string $css_var    CSS variable name without prefix.
 * @param int    $desktop    Desktop value.
 * @param int    $tablet     Tablet override.
 * @param int    $mobile     Mobile override.
 * @param string $sanitize   Sanitizer callback name.
 * @param int    $fallback   Desktop fallback.
 * @return void
 */
function swiftblock_elements_append_responsive_css_var( &$parts, $css_var, $desktop, $tablet, $mobile, $sanitize, $fallback ) {
	$desktop_value = call_user_func( $sanitize, $desktop, $fallback );
	$parts[]       = sprintf( '--sb-%s:%dpx', $css_var, $desktop_value );

	$tablet_value = call_user_func( $sanitize, $tablet, 0 );

	if ( $tablet_value > 0 ) {
		$parts[] = sprintf( '--sb-%s-tablet:%dpx', $css_var, $tablet_value );
	}

	$mobile_value = call_user_func( $sanitize, $mobile, 0 );

	if ( $mobile_value > 0 ) {
		$parts[] = sprintf( '--sb-%s-mobile:%dpx', $css_var, $mobile_value );
	}
}

/**
 * Build responsive CSS variable string from field definitions.
 *
 * @param array $attributes Block attributes.
 * @param array $fields     Field definitions.
 * @return string
 */
function swiftblock_elements_build_responsive_css_vars( $attributes, $fields ) {
	$parts = array();

	foreach ( $fields as $field ) {
		$key          = $field['key'];
		$sanitize     = ! empty( $field['is_font'] ) ? 'swiftblock_elements_sanitize_font_size' : 'swiftblock_elements_sanitize_spacing';
		$desktop      = isset( $attributes[ $key ] ) ? $attributes[ $key ] : $field['default'];
		$tablet_key   = $key . 'Tablet';
		$mobile_key   = $key . 'Mobile';
		$tablet       = isset( $attributes[ $tablet_key ] ) ? $attributes[ $tablet_key ] : 0;
		$mobile       = isset( $attributes[ $mobile_key ] ) ? $attributes[ $mobile_key ] : 0;
		$css_var      = $field['css_var'];
		$default      = $field['default'];

		swiftblock_elements_append_responsive_css_var(
			$parts,
			$css_var,
			$desktop,
			$tablet,
			$mobile,
			$sanitize,
			$default
		);
	}

	return implode( ';', $parts );
}

/**
 * Sanitize font family (system fonts and Google Fonts).
 *
 * @param string $font_family Raw font family.
 * @return string
 */
function swiftblock_elements_sanitize_font_family( $font_family ) {
	if ( ! is_string( $font_family ) || '' === $font_family ) {
		return 'system-ui, sans-serif';
	}

	$font_family = wp_strip_all_tags( $font_family );
	$font_family = trim( $font_family );

	$system_fonts = array(
		'system-ui, sans-serif',
		'Arial, Helvetica, sans-serif',
		'Georgia, serif',
		'"Times New Roman", Times, serif',
		'Verdana, sans-serif',
		'"Trebuchet MS", sans-serif',
	);

	if ( in_array( $font_family, $system_fonts, true ) ) {
		return $font_family;
	}

	if ( preg_match(
		'/^"([a-zA-Z0-9 \-\']+)",\s*(sans-serif|serif|monospace|cursive|fantasy)$/i',
		$font_family,
		$matches
	) ) {
		return sprintf(
			'"%s", %s',
			sanitize_text_field( $matches[1] ),
			strtolower( $matches[2] )
		);
	}

	return 'system-ui, sans-serif';
}

/**
 * Extract Google Font name from a CSS font-family value.
 *
 * @param string $font_family CSS font-family value.
 * @return string
 */
function swiftblock_elements_get_google_font_name( $font_family ) {
	if ( ! is_string( $font_family ) ) {
		return '';
	}

	if ( preg_match(
		'/^"([^"]+)",\s*(?:sans-serif|serif|monospace|cursive|fantasy)$/i',
		$font_family,
		$matches
	) ) {
		return sanitize_text_field( $matches[1] );
	}

	return '';
}

/**
 * Enqueue a Google Font stylesheet for frontend rendering.
 *
 * @param string $font_family CSS font-family value.
 * @return void
 */
function swiftblock_elements_enqueue_google_font( $font_family ) {
	$font_name = swiftblock_elements_get_google_font_name( $font_family );

	if ( '' === $font_name ) {
		return;
	}

	$handle = 'swiftblock-gf-' . sanitize_title( $font_name );

	if ( wp_style_is( $handle, 'enqueued' ) ) {
		return;
	}

	$family_param = str_replace( ' ', '+', rawurlencode( $font_name ) );
	$font_url     = sprintf(
		'https://fonts.googleapis.com/css2?family=%1$s:wght@400;500;600;700&display=swap',
		$family_param
	);

	wp_enqueue_style( $handle, $font_url, array(), null ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion
}

/**
 * Enqueue Google Fonts used by SwiftBlock blocks on the frontend.
 *
 * @param string $block_content Rendered block HTML.
 * @param array  $block         Block data.
 * @return string
 */
function swiftblock_elements_enqueue_block_fonts( $block_content, $block ) {
	if ( empty( $block['blockName'] ) || 0 !== strpos( $block['blockName'], 'swiftblock/' ) ) {
		return $block_content;
	}

	if ( ! empty( $block['attrs']['fontFamily'] ) ) {
		swiftblock_elements_enqueue_google_font( $block['attrs']['fontFamily'] );
	}

	return $block_content;
}
add_filter( 'render_block', 'swiftblock_elements_enqueue_block_fonts', 10, 2 );

/**
 * Resolve testimonial image URL and alt text.
 *
 * @param array $item Testimonial item.
 * @return array{url: string, alt: string}
 */
function swiftblock_elements_get_testimonial_image( $item ) {
	$image_id  = isset( $item['imageId'] ) ? absint( $item['imageId'] ) : 0;
	$image_url = '';
	$image_alt = isset( $item['imageAlt'] ) ? sanitize_text_field( $item['imageAlt'] ) : '';

	if ( $image_id ) {
		$attachment_url = wp_get_attachment_image_url( $image_id, 'thumbnail' );

		if ( $attachment_url ) {
			$image_url  = $attachment_url;
			$stored_alt = get_post_meta( $image_id, '_wp_attachment_image_alt', true );

			if ( is_string( $stored_alt ) && '' !== $stored_alt ) {
				$image_alt = sanitize_text_field( $stored_alt );
			}
		}
	} elseif ( ! empty( $item['imageUrl'] ) ) {
		$image_url = esc_url_raw( $item['imageUrl'] );
	}

	return array(
		'url' => $image_url,
		'alt' => $image_alt,
	);
}

/**
 * Filter out empty testimonial items.
 *
 * @param array $testimonials Testimonial list.
 * @return array
 */
function swiftblock_elements_filter_testimonials( $testimonials ) {
	if ( ! is_array( $testimonials ) ) {
		return array();
	}

	$filtered = array();

	foreach ( $testimonials as $item ) {
		if ( ! is_array( $item ) ) {
			continue;
		}

		$quote_content = isset( $item['content'] ) ? $item['content'] : '';
		$author_name   = isset( $item['authorName'] ) ? $item['authorName'] : '';
		$designation   = isset( $item['designation'] ) ? $item['designation'] : '';
		$image         = swiftblock_elements_get_testimonial_image( $item );

		if ( ! $quote_content && ! $author_name && ! $designation && ! $image['url'] ) {
			continue;
		}

		$filtered[] = $item;
	}

	return $filtered;
}

/**
 * Split testimonials into alternating slider rows.
 *
 * @param array $testimonials Testimonial list.
 * @return array{row_one: array, row_two: array}
 */
function swiftblock_elements_split_testimonial_rows( $testimonials ) {
	$row_one = array();
	$row_two = array();

	foreach ( $testimonials as $index => $item ) {
		if ( 0 === $index % 2 ) {
			$row_one[] = $item;
		} else {
			$row_two[] = $item;
		}
	}

	return array(
		'row_one' => $row_one,
		'row_two' => $row_two,
	);
}

/**
 * Render a single testimonial card.
 *
 * @param array $item Testimonial data.
 * @return string
 */
function swiftblock_elements_render_testimonial_card( $item ) {
	if ( ! is_array( $item ) ) {
		return '';
	}

	$quote_content = isset( $item['content'] ) ? $item['content'] : '';
	$author_name   = isset( $item['authorName'] ) ? $item['authorName'] : '';
	$designation   = isset( $item['designation'] ) ? $item['designation'] : '';
	$image         = swiftblock_elements_get_testimonial_image( $item );

	ob_start();
	?>
	<article class="swiftblock-testimonials-section__card">
		<span class="swiftblock-testimonials-section__quote" aria-hidden="true">
			<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" focusable="false"><path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179Zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179Z"/></svg>
		</span>

		<?php if ( $quote_content ) : ?>
			<p class="swiftblock-testimonials-section__content"><?php echo wp_kses_post( $quote_content ); ?></p>
		<?php endif; ?>

		<?php if ( $author_name || $designation || $image['url'] ) : ?>
			<footer class="swiftblock-testimonials-section__footer">
				<?php if ( $image['url'] ) : ?>
					<div class="swiftblock-testimonials-section__media">
						<img
							class="swiftblock-testimonials-section__avatar"
							src="<?php echo esc_url( $image['url'] ); ?>"
							alt="<?php echo esc_attr( $image['alt'] ); ?>"
							width="52"
							height="52"
							loading="lazy"
							decoding="async"
						/>
					</div>
				<?php endif; ?>

				<?php if ( $author_name || $designation ) : ?>
					<div class="swiftblock-testimonials-section__meta">
						<?php if ( $author_name ) : ?>
							<cite class="swiftblock-testimonials-section__name"><?php echo wp_kses_post( $author_name ); ?></cite>
						<?php endif; ?>
						<?php if ( $designation ) : ?>
							<span class="swiftblock-testimonials-section__designation"><?php echo wp_kses_post( $designation ); ?></span>
						<?php endif; ?>
					</div>
				<?php endif; ?>
			</footer>
		<?php endif; ?>
	</article>
	<?php
	return (string) ob_get_clean();
}

/**
 * Render a single testimonials slider slide.
 *
 * @param array $item       Testimonial data.
 * @param int   $index      Slide index.
 * @param bool  $is_active  Whether this slide is initially active.
 * @return string
 */
function swiftblock_elements_render_slider_slide( $item, $index, $is_active = false ) {
	if ( ! is_array( $item ) ) {
		return '';
	}

	$quote_content = isset( $item['content'] ) ? $item['content'] : '';
	$author_name   = isset( $item['authorName'] ) ? $item['authorName'] : '';
	$designation   = isset( $item['designation'] ) ? $item['designation'] : '';
	$image         = swiftblock_elements_get_testimonial_image( $item );

	$classes = array( 'swiftblock-testimonials-slider__slide' );

	if ( $is_active ) {
		$classes[] = 'is-active';
	}

	ob_start();
	?>
	<article
		class="<?php echo esc_attr( implode( ' ', $classes ) ); ?>"
		data-slide-index="<?php echo esc_attr( (string) $index ); ?>"
		aria-hidden="<?php echo $is_active ? 'false' : 'true'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>"
	>
		<span class="swiftblock-testimonials-slider__quote" aria-hidden="true">“</span>

		<?php if ( $quote_content ) : ?>
			<p class="swiftblock-testimonials-slider__content"><?php echo wp_kses_post( $quote_content ); ?></p>
		<?php endif; ?>

		<?php if ( $author_name || $designation || $image['url'] ) : ?>
			<footer class="swiftblock-testimonials-slider__footer">
				<?php if ( $image['url'] ) : ?>
					<div class="swiftblock-testimonials-slider__avatar-wrap">
						<img
							class="swiftblock-testimonials-slider__avatar"
							src="<?php echo esc_url( $image['url'] ); ?>"
							alt="<?php echo esc_attr( $image['alt'] ); ?>"
							width="52"
							height="52"
							loading="lazy"
							decoding="async"
						/>
					</div>
				<?php endif; ?>

				<?php if ( $author_name || $designation ) : ?>
					<div class="swiftblock-testimonials-slider__meta">
						<?php if ( $author_name ) : ?>
							<cite class="swiftblock-testimonials-slider__name"><?php echo wp_kses_post( $author_name ); ?></cite>
						<?php endif; ?>
						<?php if ( $designation ) : ?>
							<span class="swiftblock-testimonials-slider__designation"><?php echo wp_kses_post( $designation ); ?></span>
						<?php endif; ?>
					</div>
				<?php endif; ?>
			</footer>
		<?php endif; ?>
	</article>
	<?php
	return (string) ob_get_clean();
}

/**
 * Resolve logo image from a bento card item.
 *
 * @param array $item Card item.
 * @return array{url: string, alt: string}
 */
function swiftblock_elements_get_bento_logo( $item ) {
	return swiftblock_elements_get_testimonial_image(
		array(
			'imageId'  => isset( $item['logoId'] ) ? $item['logoId'] : 0,
			'imageUrl' => isset( $item['logoUrl'] ) ? $item['logoUrl'] : '',
			'imageAlt' => isset( $item['logoAlt'] ) ? $item['logoAlt'] : '',
		)
	);
}

/**
 * Render a bento testimonial card.
 *
 * @param array $item Card data.
 * @return string
 */
function swiftblock_elements_render_bento_card( $item ) {
	if ( ! is_array( $item ) ) {
		return '';
	}

	$allowed_layouts = array( 'tall', 'wide', 'small' );
	$layout          = isset( $item['layout'] ) && in_array( $item['layout'], $allowed_layouts, true )
		? $item['layout']
		: 'small';
	$is_dark         = isset( $item['style'] ) && 'dark' === $item['style'];
	$metric          = isset( $item['metric'] ) ? $item['metric'] : '';
	$metric_label    = isset( $item['metricLabel'] ) ? $item['metricLabel'] : '';
	$content         = isset( $item['content'] ) ? $item['content'] : '';
	$author_name     = isset( $item['authorName'] ) ? $item['authorName'] : '';
	$designation     = isset( $item['designation'] ) ? $item['designation'] : '';
	$avatar          = swiftblock_elements_get_testimonial_image( $item );
	$logo            = swiftblock_elements_get_bento_logo( $item );

	$card_classes = array(
		'swiftblock-testimonials-bento__card',
		'swiftblock-testimonials-bento__card--' . $layout,
	);

	if ( $is_dark ) {
		$card_classes[] = 'is-dark';
	}

	ob_start();
	?>
	<article class="<?php echo esc_attr( implode( ' ', $card_classes ) ); ?>">
		<?php if ( $metric || $metric_label ) : ?>
			<div class="swiftblock-testimonials-bento__metric">
				<?php if ( $metric ) : ?>
					<strong class="swiftblock-testimonials-bento__metric-value"><?php echo wp_kses_post( $metric ); ?></strong>
				<?php endif; ?>
				<?php if ( $metric_label ) : ?>
					<span class="swiftblock-testimonials-bento__metric-label"><?php echo wp_kses_post( $metric_label ); ?></span>
				<?php endif; ?>
			</div>
		<?php endif; ?>

		<span class="swiftblock-testimonials-bento__quote" aria-hidden="true">“</span>

		<?php if ( $content ) : ?>
			<p class="swiftblock-testimonials-bento__content"><?php echo wp_kses_post( $content ); ?></p>
		<?php endif; ?>

		<?php if ( $author_name || $designation || $avatar['url'] || $logo['url'] ) : ?>
			<footer class="swiftblock-testimonials-bento__footer">
				<div class="swiftblock-testimonials-bento__author">
					<?php if ( $avatar['url'] ) : ?>
						<img
							class="swiftblock-testimonials-bento__avatar"
							src="<?php echo esc_url( $avatar['url'] ); ?>"
							alt="<?php echo esc_attr( $avatar['alt'] ); ?>"
							width="44"
							height="44"
							loading="lazy"
							decoding="async"
						/>
					<?php endif; ?>
					<div class="swiftblock-testimonials-bento__meta">
						<?php if ( $author_name ) : ?>
							<cite class="swiftblock-testimonials-bento__name"><?php echo wp_kses_post( $author_name ); ?></cite>
						<?php endif; ?>
						<?php if ( $designation ) : ?>
							<span class="swiftblock-testimonials-bento__designation"><?php echo wp_kses_post( $designation ); ?></span>
						<?php endif; ?>
					</div>
				</div>
				<?php if ( $logo['url'] ) : ?>
					<img
						class="swiftblock-testimonials-bento__logo"
						src="<?php echo esc_url( $logo['url'] ); ?>"
						alt="<?php echo esc_attr( $logo['alt'] ); ?>"
						width="32"
						height="32"
						loading="lazy"
						decoding="async"
					/>
				<?php endif; ?>
			</footer>
		<?php endif; ?>
	</article>
	<?php
	return (string) ob_get_clean();
}

/**
 * Sanitize pricing plan list.
 *
 * @param array $plans Raw plans.
 * @return array
 */
function swiftblock_elements_filter_pricing_plans( $plans ) {
	if ( ! is_array( $plans ) ) {
		return array();
	}

	$sanitized = array();

	foreach ( $plans as $plan ) {
		if ( ! is_array( $plan ) ) {
			continue;
		}

		$name = isset( $plan['name'] ) ? wp_kses_post( $plan['name'] ) : '';
		if ( '' === trim( wp_strip_all_tags( $name ) ) ) {
			continue;
		}

		$features = array();
		if ( ! empty( $plan['features'] ) && is_array( $plan['features'] ) ) {
			foreach ( $plan['features'] as $feature ) {
				$feature = wp_kses_post( $feature );
				if ( '' !== trim( wp_strip_all_tags( $feature ) ) ) {
					$features[] = $feature;
				}
			}
		}

		$sanitized[] = array(
			'name'            => $name,
			'description'     => isset( $plan['description'] ) ? wp_kses_post( $plan['description'] ) : '',
			'price'           => isset( $plan['price'] ) ? sanitize_text_field( $plan['price'] ) : '',
			'pricePrefix'     => isset( $plan['pricePrefix'] ) ? sanitize_text_field( $plan['pricePrefix'] ) : '$',
			'priceSuffix'     => isset( $plan['priceSuffix'] ) ? sanitize_text_field( $plan['priceSuffix'] ) : '/mo',
			'buttonText'      => isset( $plan['buttonText'] ) ? wp_kses_post( $plan['buttonText'] ) : '',
			'buttonUrl'       => ! empty( $plan['buttonUrl'] ) ? esc_url_raw( $plan['buttonUrl'] ) : '#',
			'featuresHeader'  => isset( $plan['featuresHeader'] ) ? wp_kses_post( $plan['featuresHeader'] ) : '',
			'features'        => $features,
			'isFeatured'      => ! empty( $plan['isFeatured'] ),
		);
	}

	return $sanitized;
}

/**
 * Pricing checkmark icon markup.
 *
 * @return string
 */
function swiftblock_elements_get_pricing_check_icon() {
	return '<span class="swiftblock-pricing-section__check" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M6 10.2 8.6 12.8 14.2 7.2" fill="none" stroke="#0b1c10" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
}

/**
 * Render a pricing plan card.
 *
 * @param array $plan Plan data.
 * @return string
 */
function swiftblock_elements_render_pricing_card( $plan ) {
	if ( ! is_array( $plan ) ) {
		return '';
	}

	$is_featured = ! empty( $plan['isFeatured'] );
	$card_class  = 'swiftblock-pricing-section__card' . ( $is_featured ? ' is-featured' : '' );
	$btn_class   = 'swiftblock-pricing-section__button' . ( $is_featured ? ' is-accent' : '' );
	$button_url  = ! empty( $plan['buttonUrl'] ) ? esc_url( $plan['buttonUrl'] ) : '#';
	$check_icon  = swiftblock_elements_get_pricing_check_icon();

	ob_start();
	?>
	<article class="<?php echo esc_attr( $card_class ); ?>">
		<?php if ( ! empty( $plan['name'] ) ) : ?>
			<h3 class="swiftblock-pricing-section__plan-name"><?php echo wp_kses_post( $plan['name'] ); ?></h3>
		<?php endif; ?>

		<?php if ( ! empty( $plan['description'] ) ) : ?>
			<p class="swiftblock-pricing-section__plan-desc"><?php echo wp_kses_post( $plan['description'] ); ?></p>
		<?php endif; ?>

		<?php if ( ! empty( $plan['price'] ) ) : ?>
			<div class="swiftblock-pricing-section__price">
				<span class="swiftblock-pricing-section__price-prefix"><?php echo esc_html( $plan['pricePrefix'] ); ?></span>
				<span class="swiftblock-pricing-section__price-amount"><?php echo esc_html( $plan['price'] ); ?></span>
				<span class="swiftblock-pricing-section__price-suffix"><?php echo esc_html( $plan['priceSuffix'] ); ?></span>
			</div>
		<?php endif; ?>

		<?php if ( ! empty( $plan['buttonText'] ) ) : ?>
			<a class="<?php echo esc_attr( $btn_class ); ?>" href="<?php echo esc_url( $button_url ); ?>">
				<span class="swiftblock-pricing-section__button-label"><?php echo wp_kses_post( $plan['buttonText'] ); ?></span>
			</a>
		<?php endif; ?>

		<?php if ( ! empty( $plan['featuresHeader'] ) ) : ?>
			<p class="swiftblock-pricing-section__features-heading"><?php echo wp_kses_post( $plan['featuresHeader'] ); ?></p>
		<?php endif; ?>

		<?php if ( ! empty( $plan['features'] ) ) : ?>
			<ul class="swiftblock-pricing-section__features">
				<?php foreach ( $plan['features'] as $feature ) : ?>
					<li>
						<?php echo $check_icon; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<span><?php echo wp_kses_post( $feature ); ?></span>
					</li>
				<?php endforeach; ?>
			</ul>
		<?php endif; ?>
	</article>
	<?php
	return (string) ob_get_clean();
}

/**
 * Sanitize FAQ item list.
 *
 * @param array $items Raw FAQ items.
 * @return array
 */
function swiftblock_elements_filter_faq_items( $items ) {
	if ( ! is_array( $items ) ) {
		return array();
	}

	$sanitized = array();

	foreach ( $items as $item ) {
		if ( ! is_array( $item ) ) {
			continue;
		}

		$question = isset( $item['question'] ) ? wp_kses_post( $item['question'] ) : '';
		if ( '' === trim( wp_strip_all_tags( $question ) ) ) {
			continue;
		}

		$sanitized[] = array(
			'question' => $question,
			'answer'   => isset( $item['answer'] ) ? wp_kses_post( $item['answer'] ) : '',
		);
	}

	return $sanitized;
}

/**
 * FAQ accordion toggle icon markup.
 *
 * @param bool $is_open Whether the item is expanded.
 * @return string
 */
function swiftblock_elements_get_faq_toggle_icon( $is_open = false ) {
	$path = $is_open ? 'M8 14l4-4 4 4' : 'M8 10l4 4 4-4';

	return sprintf(
		'<span class="swiftblock-faq-section__icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.12"/><path d="%1$s" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
		esc_attr( $path )
	);
}

/**
 * Render a single FAQ accordion item.
 *
 * @param array $item  FAQ item data.
 * @param int   $index Item index.
 * @return string
 */
function swiftblock_elements_render_faq_item( $item, $index = 0 ) {
	if ( ! is_array( $item ) || empty( $item['question'] ) ) {
		return '';
	}

	$item_id = 'swiftblock-faq-item-' . wp_unique_id();

	ob_start();
	?>
	<div class="swiftblock-faq-section__item" data-index="<?php echo esc_attr( (string) $index ); ?>">
		<button
			type="button"
			class="swiftblock-faq-section__trigger"
			aria-expanded="false"
			aria-controls="<?php echo esc_attr( $item_id ); ?>"
		>
			<span class="swiftblock-faq-section__question"><?php echo wp_kses_post( $item['question'] ); ?></span>
			<span class="swiftblock-faq-section__toggle">
				<?php echo swiftblock_elements_get_faq_toggle_icon( false ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			</span>
		</button>
		<div id="<?php echo esc_attr( $item_id ); ?>" class="swiftblock-faq-section__panel" hidden>
			<?php if ( ! empty( $item['answer'] ) ) : ?>
				<p class="swiftblock-faq-section__answer"><?php echo wp_kses_post( $item['answer'] ); ?></p>
			<?php endif; ?>
		</div>
	</div>
	<?php
	return (string) ob_get_clean();
}

/**
 * FAQ Studio up-right arrow icon.
 *
 * @return string
 */
function swiftblock_elements_get_faq_studio_arrow_up_right() {
	return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M5 15L15 5M8 5h7v7"/></svg>';
}

/**
 * FAQ Studio right arrow icon.
 *
 * @return string
 */
function swiftblock_elements_get_faq_studio_arrow_right() {
	return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M4 10h12M11 5l5 5-5 5"/></svg>';
}

/**
 * FAQ Studio accordion toggle icon markup.
 *
 * @param bool $is_open Whether the item is expanded.
 * @return string
 */
function swiftblock_elements_get_faq_studio_toggle_icon( $is_open = false ) {
	if ( $is_open ) {
		return '<span class="swiftblock-faq-studio__toggle-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M5 5l10 10M15 5L5 15"/></svg></span>';
	}

	return '<span class="swiftblock-faq-studio__toggle-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M10 4v12M4 10h12"/></svg></span>';
}

/**
 * Render a single FAQ Studio accordion item.
 *
 * @param array $item  FAQ item data.
 * @param int   $index Item index.
 * @return string
 */
function swiftblock_elements_render_faq_studio_item( $item, $index = 0 ) {
	if ( ! is_array( $item ) || empty( $item['question'] ) ) {
		return '';
	}

	$item_id = 'swiftblock-faq-studio-item-' . wp_unique_id();

	ob_start();
	?>
	<div class="swiftblock-faq-studio__item" data-index="<?php echo esc_attr( (string) $index ); ?>">
		<button
			type="button"
			class="swiftblock-faq-studio__trigger"
			aria-expanded="false"
			aria-controls="<?php echo esc_attr( $item_id ); ?>"
		>
			<span class="swiftblock-faq-studio__question"><?php echo wp_kses_post( $item['question'] ); ?></span>
			<span class="swiftblock-faq-studio__toggle">
				<?php echo swiftblock_elements_get_faq_studio_toggle_icon( false ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			</span>
		</button>
		<div id="<?php echo esc_attr( $item_id ); ?>" class="swiftblock-faq-studio__panel" hidden>
			<?php if ( ! empty( $item['answer'] ) ) : ?>
				<p class="swiftblock-faq-studio__answer"><?php echo wp_kses_post( $item['answer'] ); ?></p>
			<?php endif; ?>
		</div>
	</div>
	<?php
	return (string) ob_get_clean();
}

/**
 * Sanitize slider animation duration.
 *
 * @param mixed $duration Raw duration in seconds.
 * @return int
 */
function swiftblock_elements_sanitize_slider_duration( $duration ) {
	$duration = absint( $duration );

	if ( $duration < 20 || $duration > 120 ) {
		return 60;
	}

	return $duration;
}

/**
 * Sanitize section layout mode.
 *
 * @param string $layout Raw layout value.
 * @return string
 */
function swiftblock_elements_sanitize_section_layout( $layout ) {
	$allowed = array( 'contained', 'full' );

	if ( in_array( $layout, $allowed, true ) ) {
		return $layout;
	}

	return 'contained';
}

/**
 * Resolve container max-width in pixels.
 *
 * @param string $preset         Preset slug.
 * @param int    $custom_width   Custom width value.
 * @return int
 */
function swiftblock_elements_get_container_width( $preset, $custom_width ) {
	$presets = array(
		'900'  => 900,
		'1140' => 1140,
		'1280' => 1280,
		'1560' => 1560,
	);

	if ( isset( $presets[ $preset ] ) ) {
		return $presets[ $preset ];
	}

	if ( 'custom' === $preset ) {
		$width = absint( $custom_width );

		if ( $width < 600 || $width > 1920 ) {
			return 1280;
		}

		return $width;
	}

	return 1280;
}

/**
 * Registers block types from the build directory manifest.
 *
 * @return void
 */
function swiftblock_elements_register_blocks() {
	wp_register_block_types_from_metadata_collection(
		__DIR__ . '/build',
		__DIR__ . '/build/blocks-manifest.php'
	);
}
add_action( 'init', 'swiftblock_elements_register_blocks' );
