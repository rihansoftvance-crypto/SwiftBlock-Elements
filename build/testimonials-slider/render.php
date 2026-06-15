<?php
/**
 * Testimonials slider server-side render.
 *
 * @package SwiftBlock_Elements
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block default content.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.NamingConventions.PrefixAllGlobals -- Block render template variables.

$attributes = swiftblock_elements_parse_block_attributes( $attributes, 'testimonials-slider' );

$heading_content     = swiftblock_elements_sanitize_rich_text( $attributes['heading'] );
$description_content = swiftblock_elements_sanitize_rich_text( $attributes['description'] );

$section_bg        = swiftblock_elements_sanitize_hex( $attributes['sectionBgColor'], swiftblock_elements_color_token( 'section_bg' ) );
$card_bg           = swiftblock_elements_sanitize_hex( $attributes['cardBgColor'], swiftblock_elements_color_token( 'container_bg' ) );
$heading_color     = swiftblock_elements_sanitize_hex( $attributes['headingColor'], swiftblock_elements_color_token( 'heading' ) );
$description_color = swiftblock_elements_sanitize_hex( $attributes['descriptionColor'], swiftblock_elements_color_token( 'muted' ) );
$text_color        = swiftblock_elements_sanitize_hex( $attributes['textColor'], swiftblock_elements_color_token( 'text' ) );
$accent_color      = swiftblock_elements_sanitize_hex( $attributes['accentColor'], swiftblock_elements_color_token( 'accent' ) );
$button_border     = swiftblock_elements_sanitize_hex( $attributes['buttonBorderColor'], swiftblock_elements_color_token( 'button_border' ) );
$button_text       = swiftblock_elements_sanitize_hex( $attributes['buttonTextColor'], swiftblock_elements_color_token( 'button_text' ) );
$font_family       = swiftblock_elements_sanitize_font_family( $attributes['fontFamily'] );
$container_max     = swiftblock_elements_resolve_slider_container_width( $attributes );

$responsive_fields = array(
	array(
		'key'     => 'sectionPaddingY',
		'css_var' => 'section-padding-y',
		'default' => swiftblock_elements_spacing_token( 'section_padding_y' ),
	),
	array(
		'key'     => 'sectionPaddingX',
		'css_var' => 'section-padding-x',
		'default' => swiftblock_elements_spacing_token( 'section_padding_x' ),
	),
	array(
		'key'     => 'columnGap',
		'css_var' => 'column-gap',
		'default' => swiftblock_elements_spacing_token( 'column_gap' ),
	),
	array(
		'key'     => 'headingFontSize',
		'css_var' => 'heading-size',
		'default' => swiftblock_elements_typography_token( 'heading_lg' ),
		'is_font' => true,
	),
	array(
		'key'     => 'descriptionFontSize',
		'css_var' => 'description-size',
		'default' => swiftblock_elements_typography_token( 'description' ),
		'is_font' => true,
	),
	array(
		'key'     => 'contentFontSize',
		'css_var' => 'content-size',
		'default' => swiftblock_elements_typography_token( 'content_lg' ),
		'is_font' => true,
	),
	array(
		'key'     => 'nameFontSize',
		'css_var' => 'name-size',
		'default' => swiftblock_elements_typography_token( 'name' ),
		'is_font' => true,
	),
	array(
		'key'     => 'designationFontSize',
		'css_var' => 'designation-size',
		'default' => swiftblock_elements_typography_token( 'designation' ),
		'is_font' => true,
	),
);

$responsive_css = swiftblock_elements_build_responsive_css_vars( $attributes, $responsive_fields );
$testimonials   = swiftblock_elements_filter_testimonials( $attributes['testimonials'] );

if ( empty( $testimonials ) ) {
	$testimonials = is_array( $attributes['testimonials'] ) ? $attributes['testimonials'] : array();
}

$slide_total = count( $testimonials );

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'swiftblock-testimonials-slider',
		'style' => sprintf(
			'--sb-section-bg:%1$s;--sb-card-bg:%2$s;--sb-heading-color:%3$s;--sb-muted-color:%4$s;--sb-description-color:%4$s;--sb-text-color:%5$s;--sb-accent:%6$s;--sb-button-border:%7$s;--sb-button-text:%8$s;--sb-font-family:%9$s;--sb-container-max-width:%10$dpx;%11$s',
			$section_bg,
			$card_bg,
			$heading_color,
			$description_color,
			$text_color,
			$accent_color,
			$button_border,
			$button_text,
			$font_family,
			$container_max,
			$responsive_css
		),
		'data-active-slide' => '0',
	)
);
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="swiftblock-testimonials-slider__container">
		<div class="swiftblock-testimonials-slider__shell">
			<div class="swiftblock-testimonials-slider__layout">
				<div class="swiftblock-testimonials-slider__intro">
					<span class="swiftblock-testimonials-slider__eyebrow"><?php esc_html_e( 'Testimonials', 'swiftblock-elements' ); ?></span>

					<?php if ( '' !== trim( wp_strip_all_tags( $heading_content ) ) ) : ?>
						<h2 class="swiftblock-testimonials-slider__heading"><?php swiftblock_elements_echo_rich_text( $heading_content ); ?></h2>
					<?php endif; ?>

					<?php if ( '' !== trim( wp_strip_all_tags( $description_content ) ) ) : ?>
						<p class="swiftblock-testimonials-slider__description"><?php swiftblock_elements_echo_rich_text( $description_content ); ?></p>
					<?php endif; ?>

					<div class="swiftblock-testimonials-slider__nav">
						<span class="swiftblock-testimonials-slider__counter" aria-live="polite">
							<span class="swiftblock-testimonials-slider__counter-current">01</span>
							<span class="swiftblock-testimonials-slider__counter-sep">/</span>
							<span class="swiftblock-testimonials-slider__counter-total"><?php echo esc_html( str_pad( (string) max( 1, $slide_total ), 2, '0', STR_PAD_LEFT ) ); ?></span>
						</span>
						<button type="button" class="swiftblock-testimonials-slider__nav-btn" data-slider-action="prev" aria-label="<?php esc_attr_e( 'Previous testimonial', 'swiftblock-elements' ); ?>"<?php echo $slide_total <= 1 ? ' disabled' : ''; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
						</button>
						<button type="button" class="swiftblock-testimonials-slider__nav-btn" data-slider-action="next" aria-label="<?php esc_attr_e( 'Next testimonial', 'swiftblock-elements' ); ?>"<?php echo $slide_total <= 1 ? ' disabled' : ''; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
						</button>
					</div>
				</div>

				<div class="swiftblock-testimonials-slider__stage">
					<?php
					foreach ( $testimonials as $index => $item ) {
						echo swiftblock_elements_render_slider_slide( $item, $index, 0 === $index ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
					}
					?>
				</div>
			</div>
		</div>
	</div>
</section>
