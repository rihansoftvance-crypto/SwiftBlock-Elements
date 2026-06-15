<?php
/**
 * Testimonial block server-side render.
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

$attributes = swiftblock_elements_parse_block_attributes( $attributes, 'testimonial-block' );

$background_color = swiftblock_elements_sanitize_hex(
	$attributes['backgroundColor'],
	swiftblock_elements_color_token( 'card_bg' )
);
$text_color = swiftblock_elements_sanitize_hex(
	$attributes['textColor'],
	swiftblock_elements_color_token( 'text' )
);
$font_family = swiftblock_elements_sanitize_font_family( $attributes['fontFamily'] );

$responsive_fields = array(
	array(
		'key'     => 'cardPadding',
		'css_var' => 'card-padding',
		'default' => swiftblock_elements_spacing_token( 'card_padding' ),
	),
	array(
		'key'     => 'innerGap',
		'css_var' => 'inner-gap',
		'default' => swiftblock_elements_spacing_token( 'gap' ),
	),
	array(
		'key'     => 'contentFontSize',
		'css_var' => 'content-size',
		'default' => swiftblock_elements_typography_token( 'content' ),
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

$responsive_css      = swiftblock_elements_build_responsive_css_vars( $attributes, $responsive_fields );
$image_attrs         = swiftblock_elements_sanitize_image_attrs( $attributes, 'thumbnail' );
$image_url           = $image_attrs['url'];
$image_alt           = $image_attrs['alt'];
$testimonial_content = swiftblock_elements_sanitize_rich_text( $attributes['content'] );
$author_name         = swiftblock_elements_sanitize_rich_text( $attributes['authorName'] );
$author_designation  = swiftblock_elements_sanitize_rich_text( $attributes['designation'] );

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'swiftblock-testimonial',
		'style' => sprintf(
			'background-color:%1$s;color:%2$s;--sb-font-family:%3$s;%4$s',
			$background_color,
			$text_color,
			$font_family,
			$responsive_css
		),
	)
);
?>
<blockquote <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="swiftblock-testimonial__inner">
		<?php if ( $image_url ) : ?>
			<div class="swiftblock-testimonial__media">
				<img
					class="swiftblock-testimonial__image"
					src="<?php echo esc_url( $image_url ); ?>"
					alt="<?php echo esc_attr( $image_alt ); ?>"
					width="80"
					height="80"
					loading="lazy"
					decoding="async"
				/>
			</div>
		<?php endif; ?>

		<div class="swiftblock-testimonial__body">
			<?php if ( '' !== trim( wp_strip_all_tags( $testimonial_content ) ) ) : ?>
				<p class="swiftblock-testimonial__content"><?php swiftblock_elements_echo_rich_text( $testimonial_content ); ?></p>
			<?php endif; ?>

			<?php if ( $author_name || $author_designation ) : ?>
				<footer class="swiftblock-testimonial__footer">
					<?php if ( '' !== trim( wp_strip_all_tags( $author_name ) ) ) : ?>
						<cite class="swiftblock-testimonial__author-name"><?php swiftblock_elements_echo_rich_text( $author_name ); ?></cite>
					<?php endif; ?>
					<?php if ( '' !== trim( wp_strip_all_tags( $author_designation ) ) ) : ?>
						<span class="swiftblock-testimonial__designation"><?php swiftblock_elements_echo_rich_text( $author_designation ); ?></span>
					<?php endif; ?>
				</footer>
			<?php endif; ?>
		</div>
	</div>
</blockquote>
