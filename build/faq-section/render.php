<?php
/**
 * FAQ section server-side render.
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

$attributes = swiftblock_elements_parse_block_attributes( $attributes, 'faq-section' );

$label_text       = swiftblock_elements_sanitize_plain_text( $attributes['label'] );
$heading_content  = swiftblock_elements_sanitize_rich_text( $attributes['heading'] );
$description_text = swiftblock_elements_sanitize_rich_text( $attributes['description'] );

$raw_section_layout = isset( $attributes['sectionLayout'] ) ? $attributes['sectionLayout'] : 'full';
$section_layout     = in_array( $raw_section_layout, array( 'contained', 'full' ), true )
	? $raw_section_layout
	: 'full';
$section_classes    = array( 'swiftblock-faq-section' );

if ( 'contained' === $section_layout ) {
	$section_classes[] = 'is-section-contained';
}

$container_width = swiftblock_elements_get_container_width(
	$attributes['containerWidth'],
	$attributes['customContainerWidth']
);

$section_bg     = swiftblock_elements_sanitize_hex( $attributes['sectionBgColor'], '#f0fdf4' );
$accent_color   = swiftblock_elements_sanitize_hex( $attributes['accentColor'], '#86efac' );
$label_color    = swiftblock_elements_sanitize_hex( $attributes['labelColor'], '#16a34a' );
$heading_color  = swiftblock_elements_sanitize_hex( $attributes['headingColor'], '#0b1c10' );
$text_color     = swiftblock_elements_sanitize_hex( $attributes['textColor'], '#4b5563' );
$item_bg        = swiftblock_elements_sanitize_hex( $attributes['itemBgColor'], '#ffffff' );
$font_family    = swiftblock_elements_sanitize_font_family( $attributes['fontFamily'] );
$default_open   = absint( $attributes['defaultOpenIndex'] );
$allow_multiple = ! empty( $attributes['allowMultipleOpen'] ) ? 'true' : 'false';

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
		'key'     => 'columnGap',
		'css_var' => 'column-gap',
		'default' => 48,
	),
	array(
		'key'     => 'itemGap',
		'css_var' => 'item-gap',
		'default' => 12,
	),
	array(
		'key'     => 'labelFontSize',
		'css_var' => 'label-size',
		'default' => 14,
		'is_font' => true,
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
		'default' => 16,
		'is_font' => true,
	),
	array(
		'key'     => 'questionFontSize',
		'css_var' => 'question-size',
		'default' => 17,
		'is_font' => true,
	),
	array(
		'key'     => 'answerFontSize',
		'css_var' => 'answer-size',
		'default' => 15,
		'is_font' => true,
	),
);

$responsive_css = swiftblock_elements_build_responsive_css_vars( $attributes, $responsive_fields );
$items          = swiftblock_elements_filter_faq_items( $attributes['items'] );

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => implode( ' ', $section_classes ),
		'data-default-open' => (string) $default_open,
		'data-allow-multiple' => $allow_multiple,
		'style' => sprintf(
			'--sb-section-bg:%1$s;--sb-accent:%2$s;--sb-label-color:%3$s;--sb-heading-color:%4$s;--sb-text-color:%5$s;--sb-item-bg:%6$s;--sb-font-family:%7$s;--sb-container-max-width:%8$dpx;%9$s',
			$section_bg,
			$accent_color,
			$label_color,
			$heading_color,
			$text_color,
			$item_bg,
			$font_family,
			$container_width,
			$responsive_css
		),
	)
);
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="swiftblock-faq-section__container">
		<div class="swiftblock-faq-section__layout">
			<div class="swiftblock-faq-section__intro">
				<?php if ( '' !== $label_text ) : ?>
					<p class="swiftblock-faq-section__label">
						<span><?php echo esc_html( $label_text ); ?></span>
					</p>
				<?php endif; ?>

				<?php if ( '' !== trim( wp_strip_all_tags( $heading_content ) ) ) : ?>
					<h2 class="swiftblock-faq-section__heading"><?php swiftblock_elements_echo_rich_text( $heading_content ); ?></h2>
				<?php endif; ?>

				<?php if ( '' !== trim( wp_strip_all_tags( $description_text ) ) ) : ?>
					<p class="swiftblock-faq-section__description"><?php swiftblock_elements_echo_rich_text( $description_text ); ?></p>
				<?php endif; ?>
			</div>

			<?php if ( ! empty( $items ) ) : ?>
				<div class="swiftblock-faq-section__list">
					<?php
					foreach ( $items as $index => $item ) {
						echo swiftblock_elements_render_faq_item( $item, $index ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
					}
					?>
				</div>
			<?php endif; ?>
		</div>
	</div>
</section>
