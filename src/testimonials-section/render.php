<?php
/**
 * Testimonials section server-side render.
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

$attributes = swiftblock_elements_parse_block_attributes( $attributes, 'testimonials-section' );

$badge_text_content = swiftblock_elements_sanitize_rich_text( $attributes['badgeText'] );
$heading_content    = swiftblock_elements_sanitize_rich_text( $attributes['heading'] );

$section_layout   = swiftblock_elements_sanitize_section_layout( $attributes['sectionLayout'] );
$container_width  = swiftblock_elements_get_container_width(
	$attributes['containerWidth'],
	$attributes['customContainerWidth']
);
$section_classes  = array( 'swiftblock-testimonials-section' );

if ( 'full' === $section_layout ) {
	$section_classes[] = 'is-section-full';
}

if ( isset( $attributes['sectionBgColor'] ) && 'transparent' === $attributes['sectionBgColor'] ) {
	$section_classes[] = 'is-section-bg-transparent';
}

$section_bg         = swiftblock_elements_sanitize_hex( $attributes['sectionBgColor'], swiftblock_elements_color_token( 'section_bg' ) );
$container_bg       = swiftblock_elements_sanitize_hex( $attributes['containerBgColor'], swiftblock_elements_color_token( 'container_bg' ) );
$card_bg            = swiftblock_elements_sanitize_hex( $attributes['cardBgColor'], swiftblock_elements_color_token( 'card_bg' ) );
$heading_color      = swiftblock_elements_sanitize_hex( $attributes['headingColor'], swiftblock_elements_color_token( 'heading' ) );
$text_color         = swiftblock_elements_sanitize_hex( $attributes['textColor'], swiftblock_elements_color_token( 'text' ) );
$accent_color       = swiftblock_elements_sanitize_hex( $attributes['accentColor'], swiftblock_elements_color_token( 'accent' ) );
$badge_bg           = swiftblock_elements_sanitize_hex( $attributes['badgeBgColor'], swiftblock_elements_color_token( 'badge_bg' ) );
$badge_text_color   = swiftblock_elements_sanitize_hex( $attributes['badgeTextColor'], swiftblock_elements_color_token( 'badge_text' ) );
$font_family        = swiftblock_elements_sanitize_font_family( $attributes['fontFamily'] );
$slider_duration    = swiftblock_elements_sanitize_slider_duration( $attributes['sliderDuration'] );

$responsive_fields = array(
	array(
		'key'     => 'sectionPaddingY',
		'css_var' => 'section-padding-y',
		'default' => swiftblock_elements_spacing_token( 'section_padding_y' ),
	),
	array(
		'key'     => 'containerPadding',
		'css_var' => 'container-padding',
		'default' => swiftblock_elements_spacing_token( 'container_padding' ),
	),
	array(
		'key'     => 'cardPadding',
		'css_var' => 'card-padding',
		'default' => swiftblock_elements_spacing_token( 'card_padding' ),
	),
	array(
		'key'     => 'cardGap',
		'css_var' => 'card-gap',
		'default' => swiftblock_elements_spacing_token( 'gap' ),
	),
	array(
		'key'     => 'headingFontSize',
		'css_var' => 'heading-size',
		'default' => swiftblock_elements_typography_token( 'heading' ),
		'is_font' => true,
	),
	array(
		'key'     => 'contentFontSize',
		'css_var' => 'content-size',
		'default' => 16,
		'is_font' => true,
	),
	array(
		'key'     => 'nameFontSize',
		'css_var' => 'name-size',
		'default' => 16,
		'is_font' => true,
	),
	array(
		'key'     => 'designationFontSize',
		'css_var' => 'designation-size',
		'default' => 14,
		'is_font' => true,
	),
);

$responsive_css = swiftblock_elements_build_responsive_css_vars( $attributes, $responsive_fields );

$testimonials       = swiftblock_elements_filter_testimonials( $attributes['testimonials'] );
$rows               = swiftblock_elements_split_testimonial_rows( $testimonials );

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class'              => implode( ' ', $section_classes ),
		'data-slide-count'     => (string) count( $testimonials ),
		'data-row-one-count'   => (string) count( $rows['row_one'] ),
		'data-row-two-count'   => (string) count( $rows['row_two'] ),
		'data-slider-duration' => (string) $slider_duration,
		'style'              => sprintf(
			'--sb-section-bg:%1$s;--sb-container-bg:%2$s;--sb-card-bg:%3$s;--sb-heading-color:%4$s;--sb-text-color:%5$s;--sb-accent:%6$s;--sb-badge-bg:%7$s;--sb-badge-text:%8$s;--sb-font-family:%9$s;--sb-slider-duration:%10$ds;--sb-container-max-width:%11$dpx;%12$s',
			$section_bg,
			$container_bg,
			$card_bg,
			$heading_color,
			$text_color,
			$accent_color,
			$badge_bg,
			$badge_text_color,
			$font_family,
			$slider_duration,
			$container_width,
			$responsive_css
		),
	)
);

/**
 * Render one marquee set of testimonial cards.
 *
 * @param array $row_items Row items.
 * @return void
 */
$render_marquee_row = static function ( $row_items ) {
	echo '<div class="swiftblock-testimonials-section__track-set">';

	foreach ( $row_items as $item ) {
		// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Card HTML is escaped in helper.
		echo swiftblock_elements_render_testimonial_card( $item );
	}

	echo '</div>';
};
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="swiftblock-testimonials-section__glow" aria-hidden="true"></div>

	<div class="swiftblock-testimonials-section__container">
		<?php if ( $badge_text_content || $heading_content ) : ?>
			<header class="swiftblock-testimonials-section__header">
				<?php if ( $badge_text_content ) : ?>
					<div class="swiftblock-testimonials-section__badge">
						<span class="swiftblock-testimonials-section__badge-icon" aria-hidden="true">★</span>
						<span class="swiftblock-testimonials-section__badge-text"><?php swiftblock_elements_echo_rich_text( $badge_text_content ); ?></span>
					</div>
				<?php endif; ?>

				<?php if ( $heading_content ) : ?>
					<h2 class="swiftblock-testimonials-section__heading"><?php swiftblock_elements_echo_rich_text( $heading_content ); ?></h2>
				<?php endif; ?>
			</header>
		<?php endif; ?>
	</div>

	<?php if ( ! empty( $testimonials ) ) : ?>
		<div class="swiftblock-testimonials-section__slider">
			<?php if ( ! empty( $rows['row_one'] ) ) : ?>
				<div class="swiftblock-testimonials-section__track swiftblock-testimonials-section__track--right">
					<div class="swiftblock-testimonials-section__track-inner">
						<?php $render_marquee_row( $rows['row_one'] ); ?>
					</div>
				</div>
			<?php endif; ?>

			<?php if ( ! empty( $rows['row_two'] ) ) : ?>
				<div class="swiftblock-testimonials-section__track swiftblock-testimonials-section__track--left">
					<div class="swiftblock-testimonials-section__track-inner">
						<?php $render_marquee_row( $rows['row_two'] ); ?>
					</div>
				</div>
			<?php endif; ?>
		</div>

		<div class="swiftblock-testimonials-section__controls">
			<div
				class="swiftblock-testimonials-section__dots"
				role="tablist"
				aria-label="<?php esc_attr_e( 'Testimonial slides', 'swiftblock-elements' ); ?>"
			>
				<?php foreach ( $testimonials as $slide_index => $slide_item ) : ?>
					<button
						type="button"
						class="swiftblock-testimonials-section__dot<?php echo 0 === $slide_index ? ' is-active' : ''; ?>"
						data-slide="<?php echo esc_attr( (string) $slide_index ); ?>"
						role="tab"
						aria-selected="<?php echo 0 === $slide_index ? 'true' : 'false'; ?>"
						aria-label="<?php echo esc_attr( sprintf( /* translators: %d: slide number */ __( 'Go to testimonial %d', 'swiftblock-elements' ), $slide_index + 1 ) ); ?>"
					></button>
				<?php endforeach; ?>
			</div>

			<button
				type="button"
				class="swiftblock-testimonials-section__toggle is-playing"
				aria-pressed="false"
				aria-label="<?php esc_attr_e( 'Pause slider', 'swiftblock-elements' ); ?>"
			>
				<span class="swiftblock-testimonials-section__toggle-icon swiftblock-testimonials-section__toggle-icon--pause" aria-hidden="true">
					<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="2" width="4" height="14" rx="1"/><rect x="11" y="2" width="4" height="14" rx="1"/></svg>
				</span>
				<span class="swiftblock-testimonials-section__toggle-icon swiftblock-testimonials-section__toggle-icon--play" aria-hidden="true">
					<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5v13l11-6.5-11-6.5z"/></svg>
				</span>
			</button>
		</div>
	<?php endif; ?>
</section>
