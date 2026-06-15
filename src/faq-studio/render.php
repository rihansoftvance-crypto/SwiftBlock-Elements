<?php
/**
 * FAQ Studio server-side render.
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

$attributes = swiftblock_elements_parse_block_attributes( $attributes, 'faq-studio' );

$header_left_label  = swiftblock_elements_sanitize_plain_text( $attributes['headerLeftLabel'] );
$header_right_label = swiftblock_elements_sanitize_plain_text( $attributes['headerRightLabel'] );
$description_text   = swiftblock_elements_sanitize_rich_text( $attributes['description'] );
$image_attrs        = swiftblock_elements_sanitize_image_attrs( $attributes );
$image_url          = $image_attrs['url'];
$image_alt          = $image_attrs['alt'];

$raw_section_layout = isset( $attributes['sectionLayout'] ) ? $attributes['sectionLayout'] : 'full';
$section_layout     = in_array( $raw_section_layout, array( 'contained', 'full' ), true )
	? $raw_section_layout
	: 'full';
$section_classes    = array( 'swiftblock-faq-studio' );

if ( 'contained' === $section_layout ) {
	$section_classes[] = 'is-section-contained';
}

$container_width = swiftblock_elements_get_container_width(
	$attributes['containerWidth'],
	$attributes['customContainerWidth']
);

$section_bg    = swiftblock_elements_sanitize_hex( $attributes['sectionBgColor'], '#f8f6f2' );
$item_bg       = swiftblock_elements_sanitize_hex( $attributes['itemBgColor'], '#ffffff' );
$accent_color  = swiftblock_elements_sanitize_hex( $attributes['accentColor'], '#b8956a' );
$heading_color = swiftblock_elements_sanitize_hex( $attributes['headingColor'], '#121212' );
$text_color    = swiftblock_elements_sanitize_hex( $attributes['textColor'], '#5a5a5a' );
$link_color    = swiftblock_elements_sanitize_hex( $attributes['linkColor'], '#121212' );
$font_family   = swiftblock_elements_sanitize_font_family( $attributes['fontFamily'] );
$default_open  = absint( $attributes['defaultOpenIndex'] );
$allow_multiple = ! empty( $attributes['allowMultipleOpen'] ) ? 'true' : 'false';

$left_url  = swiftblock_elements_sanitize_link_url( $attributes['headerLeftUrl'], '#' );
$right_url = swiftblock_elements_sanitize_link_url( $attributes['headerRightUrl'], '#' );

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
		'default' => 56,
	),
	array(
		'key'     => 'itemGap',
		'css_var' => 'item-gap',
		'default' => 8,
	),
	array(
		'key'     => 'navFontSize',
		'css_var' => 'nav-size',
		'default' => 15,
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
		'default' => 16,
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
		'class'               => implode( ' ', $section_classes ),
		'data-default-open'   => (string) $default_open,
		'data-allow-multiple' => $allow_multiple,
		'style'               => sprintf(
			'--sb-section-bg:%1$s;--sb-item-bg:%2$s;--sb-accent:%3$s;--sb-heading-color:%4$s;--sb-text-color:%5$s;--sb-link-color:%6$s;--sb-font-family:%7$s;--sb-container-max-width:%8$dpx;%9$s',
			$section_bg,
			$item_bg,
			$accent_color,
			$heading_color,
			$text_color,
			$link_color,
			$font_family,
			$container_width,
			$responsive_css
		),
	)
);
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="swiftblock-faq-studio__container">
		<div class="swiftblock-faq-studio__topbar">
			<?php if ( '' !== $header_left_label ) : ?>
				<a class="swiftblock-faq-studio__nav-link is-left" href="<?php echo esc_url( $left_url ); ?>">
					<span><?php echo esc_html( $header_left_label ); ?></span>
					<?php echo swiftblock_elements_get_faq_studio_arrow_up_right(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</a>
			<?php endif; ?>

			<?php if ( '' !== $header_right_label ) : ?>
				<a class="swiftblock-faq-studio__nav-link is-right" href="<?php echo esc_url( $right_url ); ?>">
					<span><?php echo esc_html( $header_right_label ); ?></span>
					<?php echo swiftblock_elements_get_faq_studio_arrow_right(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</a>
			<?php endif; ?>
		</div>

		<div class="swiftblock-faq-studio__layout">
			<div class="swiftblock-faq-studio__intro">
				<?php if ( $image_url ) : ?>
					<figure class="swiftblock-faq-studio__media">
						<img
							src="<?php echo esc_url( $image_url ); ?>"
							alt="<?php echo esc_attr( $image_alt ); ?>"
							loading="lazy"
							decoding="async"
						/>
					</figure>
				<?php endif; ?>

				<?php if ( '' !== trim( wp_strip_all_tags( $description_text ) ) ) : ?>
					<p class="swiftblock-faq-studio__description"><?php swiftblock_elements_echo_rich_text( $description_text ); ?></p>
				<?php endif; ?>
			</div>

			<?php if ( ! empty( $items ) ) : ?>
				<div class="swiftblock-faq-studio__list">
					<?php
					foreach ( $items as $index => $item ) {
						echo swiftblock_elements_render_faq_studio_item( $item, $index ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
					}
					?>
				</div>
			<?php endif; ?>
		</div>
	</div>
</section>
