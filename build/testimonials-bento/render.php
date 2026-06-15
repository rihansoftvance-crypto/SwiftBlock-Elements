<?php
/**
 * Testimonials bento server-side render.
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

$attributes = swiftblock_elements_parse_block_attributes( $attributes, 'testimonials-bento' );

$button_url = swiftblock_elements_sanitize_link_url( $attributes['buttonUrl'], '' );
$rating     = swiftblock_elements_sanitize_plain_text( $attributes['rating'] );

$section_layout  = swiftblock_elements_sanitize_section_layout( $attributes['sectionLayout'] );
$container_width = swiftblock_elements_get_container_width(
	$attributes['containerWidth'],
	$attributes['customContainerWidth']
);

$section_classes = array( 'swiftblock-testimonials-bento' );

if ( 'full' === $section_layout ) {
	$section_classes[] = 'is-section-full';
}

if ( isset( $attributes['sectionBgColor'] ) && 'transparent' === $attributes['sectionBgColor'] ) {
	$section_classes[] = 'is-section-bg-transparent';
}

$section_bg        = swiftblock_elements_sanitize_hex( $attributes['sectionBgColor'], swiftblock_elements_color_token( 'section_bg' ) );
$container_bg      = swiftblock_elements_sanitize_hex( $attributes['containerBgColor'], swiftblock_elements_color_token( 'container_bg' ) );
$card_bg           = swiftblock_elements_sanitize_hex( $attributes['cardBgColor'], swiftblock_elements_color_token( 'card_bg' ) );
$card_dark_bg      = swiftblock_elements_sanitize_hex( $attributes['cardDarkBgColor'], swiftblock_elements_color_token( 'dark_surface' ) );
$heading_color     = swiftblock_elements_sanitize_hex( $attributes['headingColor'], swiftblock_elements_color_token( 'heading' ) );
$subheading_color  = swiftblock_elements_sanitize_hex( $attributes['subHeadingColor'], swiftblock_elements_color_token( 'muted' ) );
$text_color        = swiftblock_elements_sanitize_hex( $attributes['textColor'], swiftblock_elements_color_token( 'text' ) );
$accent_color      = swiftblock_elements_sanitize_hex( $attributes['accentColor'], swiftblock_elements_color_token( 'accent' ) );
$button_bg         = swiftblock_elements_sanitize_hex( $attributes['buttonBgColor'], swiftblock_elements_color_token( 'button_bg' ) );
$button_text       = swiftblock_elements_sanitize_hex( $attributes['buttonTextColor'], swiftblock_elements_color_token( 'button_text' ) );
$font_family = swiftblock_elements_sanitize_font_family( $attributes['fontFamily'] );

$responsive_fields = array(
	array(
		'key'     => 'sectionPaddingY',
		'css_var' => 'section-padding-y',
		'default' => 48,
	),
	array(
		'key'     => 'sectionPaddingX',
		'css_var' => 'section-padding-x',
		'default' => 20,
	),
	array(
		'key'     => 'containerPadding',
		'css_var' => 'container-padding',
		'default' => 48,
	),
	array(
		'key'     => 'cardPadding',
		'css_var' => 'card-padding',
		'default' => 28,
	),
	array(
		'key'     => 'gridGap',
		'css_var' => 'grid-gap',
		'default' => 20,
	),
	array(
		'key'     => 'headerMarginBottom',
		'css_var' => 'header-margin-bottom',
		'default' => 40,
	),
	array(
		'key'     => 'headingFontSize',
		'css_var' => 'heading-size',
		'default' => 48,
		'is_font' => true,
	),
	array(
		'key'     => 'subHeadingFontSize',
		'css_var' => 'subheading-size',
		'default' => 32,
		'is_font' => true,
	),
	array(
		'key'     => 'descriptionFontSize',
		'css_var' => 'description-size',
		'default' => 15,
		'is_font' => true,
	),
	array(
		'key'     => 'labelFontSize',
		'css_var' => 'label-size',
		'default' => 14,
		'is_font' => true,
	),
	array(
		'key'     => 'metricFontSize',
		'css_var' => 'metric-size',
		'default' => 48,
		'is_font' => true,
	),
	array(
		'key'     => 'metricLabelFontSize',
		'css_var' => 'metric-label-size',
		'default' => 18,
		'is_font' => true,
	),
	array(
		'key'     => 'contentFontSize',
		'css_var' => 'content-size',
		'default' => 15,
		'is_font' => true,
	),
	array(
		'key'     => 'nameFontSize',
		'css_var' => 'name-size',
		'default' => 15,
		'is_font' => true,
	),
	array(
		'key'     => 'designationFontSize',
		'css_var' => 'designation-size',
		'default' => 13,
		'is_font' => true,
	),
	array(
		'key'     => 'smallCardFontSize',
		'css_var' => 'small-content-size',
		'default' => 13,
		'is_font' => true,
	),
	array(
		'key'     => 'buttonFontSize',
		'css_var' => 'button-size',
		'default' => 14,
		'is_font' => true,
	),
);

$responsive_css = swiftblock_elements_build_responsive_css_vars( $attributes, $responsive_fields );

$cards       = is_array( $attributes['cards'] ) ? $attributes['cards'] : array();
$tall_card   = null;
$wide_card   = null;
$small_cards = array();

foreach ( $cards as $card ) {
	if ( ! is_array( $card ) ) {
		continue;
	}

	$layout = isset( $card['layout'] ) ? $card['layout'] : 'small';

	if ( 'tall' === $layout && ! $tall_card ) {
		$tall_card = $card;
	} elseif ( 'wide' === $layout && ! $wide_card ) {
		$wide_card = $card;
	} else {
		$small_cards[] = $card;
	}
}

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => implode( ' ', $section_classes ),
		'style' => sprintf(
			'--sb-section-bg:%1$s;--sb-container-bg:%2$s;--sb-card-bg:%3$s;--sb-card-dark-bg:%4$s;--sb-heading-color:%5$s;--sb-muted-color:%6$s;--sb-subheading-color:%6$s;--sb-text-color:%7$s;--sb-accent:%8$s;--sb-button-bg:%9$s;--sb-button-text:%10$s;--sb-font-family:%11$s;--sb-container-max-width:%12$dpx;%13$s',
			$section_bg,
			$container_bg,
			$card_bg,
			$card_dark_bg,
			$heading_color,
			$subheading_color,
			$text_color,
			$accent_color,
			$button_bg,
			$button_text,
			$font_family,
			$container_width,
			$responsive_css
		),
	)
);
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="swiftblock-testimonials-bento__container">
		<header class="swiftblock-testimonials-bento__header">
			<?php if ( ! empty( $attributes['label'] ) ) : ?>
				<p class="swiftblock-testimonials-bento__label">
					<span><?php echo wp_kses_post( $attributes['label'] ); ?></span>
				</p>
			<?php endif; ?>

			<?php if ( ! empty( $attributes['heading'] ) ) : ?>
				<h2 class="swiftblock-testimonials-bento__heading"><?php echo wp_kses_post( $attributes['heading'] ); ?></h2>
			<?php endif; ?>

			<?php if ( ! empty( $attributes['subHeading'] ) ) : ?>
				<p class="swiftblock-testimonials-bento__subheading"><?php echo wp_kses_post( $attributes['subHeading'] ); ?></p>
			<?php endif; ?>

			<?php if ( ! empty( $attributes['description'] ) ) : ?>
				<p class="swiftblock-testimonials-bento__description"><?php echo wp_kses_post( $attributes['description'] ); ?></p>
			<?php endif; ?>
		</header>

		<?php if ( $tall_card || $wide_card || ! empty( $small_cards ) ) : ?>
			<div class="swiftblock-testimonials-bento__grid">
				<?php if ( $tall_card ) : ?>
					<?php echo swiftblock_elements_render_bento_card( $tall_card ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<?php endif; ?>

				<div class="swiftblock-testimonials-bento__right">
					<?php if ( $wide_card ) : ?>
						<?php echo swiftblock_elements_render_bento_card( $wide_card ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
					<?php endif; ?>

					<?php if ( ! empty( $small_cards ) ) : ?>
						<div class="swiftblock-testimonials-bento__bottom">
							<?php foreach ( array_slice( $small_cards, 0, 2 ) as $small_card ) : ?>
								<?php echo swiftblock_elements_render_bento_card( $small_card ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							<?php endforeach; ?>
						</div>
					<?php endif; ?>
				</div>
			</div>
		<?php endif; ?>

		<footer class="swiftblock-testimonials-bento__bar">
			<?php if ( ! empty( $attributes['clientsText'] ) ) : ?>
				<p class="swiftblock-testimonials-bento__clients"><?php echo wp_kses_post( $attributes['clientsText'] ); ?></p>
			<?php endif; ?>

			<div class="swiftblock-testimonials-bento__rating">
				<span class="swiftblock-testimonials-bento__stars" aria-hidden="true">★★★★★</span>
				<?php if ( '' !== $rating ) : ?>
					<strong class="swiftblock-testimonials-bento__rating-value"><?php echo esc_html( $rating ); ?></strong>
				<?php endif; ?>
				<?php if ( ! empty( $attributes['reviewsText'] ) ) : ?>
					<span class="swiftblock-testimonials-bento__reviews"><?php echo wp_kses_post( $attributes['reviewsText'] ); ?></span>
				<?php endif; ?>
			</div>

			<?php if ( ! empty( $attributes['buttonText'] ) && $button_url ) : ?>
				<a class="swiftblock-testimonials-bento__button" href="<?php echo esc_url( $button_url ); ?>">
					<span class="swiftblock-testimonials-bento__button-label"><?php echo wp_kses_post( $attributes['buttonText'] ); ?></span>
					<span class="swiftblock-testimonials-bento__button-icon" aria-hidden="true">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
							<path d="M7 17L17 7"/>
							<path d="M9 7h8v8"/>
						</svg>
					</span>
				</a>
			<?php endif; ?>
		</footer>
	</div>
</section>
