<?php
/**
 * Pricing section server-side render.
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

$attributes = swiftblock_elements_parse_block_attributes( $attributes, 'pricing-section' );

$badge_text_content = swiftblock_elements_sanitize_plain_text( $attributes['badgeText'] );
$heading_content    = swiftblock_elements_sanitize_rich_text( $attributes['heading'] );

$container_width = swiftblock_elements_get_container_width(
	$attributes['containerWidth'],
	$attributes['customContainerWidth']
);

$section_bg            = swiftblock_elements_sanitize_hex( $attributes['sectionBgColor'], '#f3f4f6' );
$badge_bg              = swiftblock_elements_sanitize_hex( $attributes['badgeBgColor'], '#a3ff33' );
$badge_text            = swiftblock_elements_sanitize_hex( $attributes['badgeTextColor'], '#0b1c10' );
$heading_color         = swiftblock_elements_sanitize_hex( $attributes['headingColor'], '#0b1c10' );
$accent_color          = swiftblock_elements_sanitize_hex( $attributes['accentColor'], '#a3ff33' );
$card_bg               = swiftblock_elements_sanitize_hex( $attributes['cardBgColor'], '#ffffff' );
$text_color            = swiftblock_elements_sanitize_hex( $attributes['textColor'], '#374151' );
$muted_color           = swiftblock_elements_sanitize_hex( $attributes['mutedColor'], '#6b7280' );
$button_dark_bg        = swiftblock_elements_sanitize_hex( $attributes['buttonDarkBgColor'], '#0b1c10' );
$button_dark_text      = swiftblock_elements_sanitize_hex( $attributes['buttonDarkTextColor'], '#ffffff' );
$button_accent_bg      = swiftblock_elements_sanitize_hex( $attributes['buttonAccentBgColor'], '#a3ff33' );
$button_accent_text    = swiftblock_elements_sanitize_hex( $attributes['buttonAccentTextColor'], '#0b1c10' );
$font_family           = swiftblock_elements_sanitize_font_family( $attributes['fontFamily'] );

$responsive_fields = array(
	array(
		'key'     => 'sectionPaddingY',
		'css_var' => 'section-padding-y',
		'default' => 64,
	),
	array(
		'key'     => 'sectionPaddingX',
		'css_var' => 'section-padding-x',
		'default' => 24,
	),
	array(
		'key'     => 'cardPadding',
		'css_var' => 'card-padding',
		'default' => 32,
	),
	array(
		'key'     => 'cardGap',
		'css_var' => 'card-gap',
		'default' => 24,
	),
	array(
		'key'     => 'headingFontSize',
		'css_var' => 'heading-size',
		'default' => 48,
		'is_font' => true,
	),
	array(
		'key'     => 'descriptionFontSize',
		'css_var' => 'description-size',
		'default' => 15,
		'is_font' => true,
	),
	array(
		'key'     => 'planNameFontSize',
		'css_var' => 'plan-name-size',
		'default' => 22,
		'is_font' => true,
	),
	array(
		'key'     => 'priceFontSize',
		'css_var' => 'price-size',
		'default' => 56,
		'is_font' => true,
	),
	array(
		'key'     => 'featureFontSize',
		'css_var' => 'feature-size',
		'default' => 15,
		'is_font' => true,
	),
);

$responsive_css = swiftblock_elements_build_responsive_css_vars( $attributes, $responsive_fields );
$plans          = swiftblock_elements_filter_pricing_plans( $attributes['plans'] );

if ( empty( $plans ) && is_array( $attributes['plans'] ) ) {
	$plans = swiftblock_elements_filter_pricing_plans( $attributes['plans'] );
}

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'swiftblock-pricing-section',
		'style' => sprintf(
			'--sb-section-bg:%1$s;--sb-badge-bg:%2$s;--sb-badge-text:%3$s;--sb-heading-color:%4$s;--sb-accent:%5$s;--sb-card-bg:%6$s;--sb-text-color:%7$s;--sb-muted-color:%8$s;--sb-button-dark-bg:%9$s;--sb-button-dark-text:%10$s;--sb-button-accent-bg:%11$s;--sb-button-accent-text:%12$s;--sb-font-family:%13$s;--sb-container-max-width:%14$dpx;%15$s',
			$section_bg,
			$badge_bg,
			$badge_text,
			$heading_color,
			$accent_color,
			$card_bg,
			$text_color,
			$muted_color,
			$button_dark_bg,
			$button_dark_text,
			$button_accent_bg,
			$button_accent_text,
			$font_family,
			$container_width,
			$responsive_css
		),
	)
);
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="swiftblock-pricing-section__container">
		<header class="swiftblock-pricing-section__header">
			<?php if ( '' !== $badge_text_content ) : ?>
				<p class="swiftblock-pricing-section__badge">
					<span><?php echo esc_html( $badge_text_content ); ?></span>
				</p>
			<?php endif; ?>

			<?php if ( '' !== trim( wp_strip_all_tags( $heading_content ) ) ) : ?>
				<h2 class="swiftblock-pricing-section__heading"><?php swiftblock_elements_echo_rich_text( $heading_content ); ?></h2>
			<?php endif; ?>
		</header>

		<?php if ( ! empty( $plans ) ) : ?>
			<div class="swiftblock-pricing-section__grid">
				<?php
				foreach ( $plans as $plan ) {
					echo swiftblock_elements_render_pricing_card( $plan ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				}
				?>
			</div>
		<?php endif; ?>
	</div>
</section>
