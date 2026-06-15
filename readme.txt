=== SwiftBlock Elements ===
Contributors: rihansoftvance, johirrihan
Tags: block, gutenberg, testimonial, faq, pricing
Requires at least: 6.8
Tested up to: 6.8
Requires PHP: 7.4
Stable tag: 0.2.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Professional Gutenberg blocks for testimonials, pricing tables, and FAQ sections — responsive, accessible, and translation-ready.

== Description ==

SwiftBlock Elements is a lightweight WordPress block plugin built with the Block API (apiVersion 3). Each block is server-rendered with sanitized attributes and escaped output, following WordPress Coding Standards.

**Included blocks**

* **Testimonial Block** — Single quote card with author image, name, role, and customizable colors.
* **Testimonials Section** — Badge, heading, and auto-scrolling testimonial slider inside a contained card.
* **Testimonials Bento** — Bento-grid layout with metrics, client logos, and mixed card sizes.
* **Testimonials Slider** — Split layout with manual slider controls and pagination.
* **Pricing Section** — Three-column pricing cards with featured plan highlight.
* **FAQ Section** — Two-column glass-style accordion with green gradient background.
* **FAQ Studio** — Luxury FAQ layout with image sidebar, navigation links, and plus/minus accordion.

**Features**

* Dynamic blocks with `render.php` (no saved HTML in the database).
* Shared design tokens for consistent colors, spacing, and typography.
* Per-block responsive controls (Desktop, Tablet, Phone) in the editor sidebar.
* Full-width section backgrounds with contained content areas.
* Block anchor IDs and top/bottom margin spacing via native block supports.
* Translation-ready using the `swiftblock-elements` text domain.
* Front-end scripts only where interactivity is required (sliders and FAQ accordions).

== Installation ==

1. Upload the `swiftblock-elements` folder to `/wp-content/plugins/`, or install through **Plugins → Add New** in WordPress admin.
2. Activate the plugin through the **Plugins** screen.
3. Open the Block Editor on any page or post.
4. Click the block inserter (+) and search for **SwiftBlock**, **Testimonial**, **FAQ**, or **Pricing**.
5. Configure colors, typography, and spacing from the block sidebar.

== Source code and development ==

Human-readable source files are included in the `src/` directory of this plugin. Compiled and minified assets in `build/` are generated from that source.

**Public source repository:** https://github.com/rihansoftvance-crypto/SwiftBlock-Elements

**Build tools:** Node.js, npm, and `@wordpress/scripts`.

**Build steps:**

1. Install dependencies: `npm install`
2. Compile assets: `npm run build`

Source maps to compiled output as follows:

* `src/{block}/block.json` → `build/{block}/block.json`
* `src/{block}/index.js` → `build/{block}/index.js` (editor script)
* `src/{block}/view.js` → `build/{block}/view.js` (front-end script, where applicable)
* `src/{block}/render.php` → `build/{block}/render.php`
* `src/{block}/style.scss` → `build/{block}/style-index.css`
* `src/{block}/editor.scss` → `build/{block}/index.css`
* `src/shared/` — shared editor components used across blocks
* `includes/design-tokens.php` — kept in sync with `src/shared/design-tokens.js`

== External services ==

This plugin connects to **Google Fonts** (provided by Google LLC) for optional typography in blocks.

**What it is used for**

* In the block editor, the font family control loads a list of Google Font family names so authors can choose a font for a block.
* On the front end, when a block uses a Google Font (not a system font), the plugin loads the font stylesheet so visitors see the selected typography.

**What data is sent and when**

* **Editor:** When an author opens a block sidebar font control, the editor requests `https://fonts.google.com/metadata/fonts` to load the public Google Fonts catalog. No personal user data is sent; this is a public metadata request from the site administrator's browser.
* **Front end:** When a page containing a block with a Google Font is viewed, the visitor's browser requests `https://fonts.googleapis.com/css2` for the selected font family. Google may receive the visitor's IP address and browser information as with any third-party stylesheet request. This only happens when a block is configured to use a Google Font.

**Terms and privacy**

* Google Fonts terms of service: https://developers.google.com/fonts/terms
* Google privacy policy: https://policies.google.com/privacy

== Frequently Asked Questions ==

= Does this plugin require the block editor? =

Yes. SwiftBlock Elements requires WordPress 6.8 or later with the Gutenberg block editor.

= Are block attributes sanitized? =

Yes. All user-provided content is sanitized on the server before output. Plain text uses `sanitize_text_field`, rich text uses `wp_kses_post`, URLs use `esc_url_raw`, and colors use `sanitize_hex_color`.

= Is the plugin translation-ready? =

Yes. User-facing strings use the `swiftblock-elements` text domain. Place compiled `.mo` files in the `languages/` folder or use a translation plugin.

= Do all blocks load JavaScript on the front end? =

No. Static blocks such as Testimonial and Pricing render entirely in PHP. Interactive blocks (FAQ accordions, testimonial sliders) enqueue minimal view scripts only when the block is present on the page.

= Can I use full-width backgrounds? =

Yes. Section blocks support **Full Width Background** in the Layout panel and native **Align → Full width** in the block toolbar.

= Does this plugin use external services? =

Yes. Optional Google Fonts are used when you choose a Google Font in block settings. See the **External services** section above for details.

== Screenshots ==

1. Testimonials Bento block in the editor with responsive device preview.
2. FAQ Studio block with luxury accordion styling on the front end.
3. Pricing Section with three plan cards and featured middle column.

== Changelog ==

= 0.2.0 =
* Added Pricing Section, FAQ Section, and FAQ Studio blocks.
* Added Testimonials Section, Bento, and Slider blocks.
* Introduced shared design tokens and responsive editor controls.
* Added `includes/block-helpers.php` — attribute defaults loaded from `block.json`.
* Hardened sanitization and escaping across all `render.php` templates.
* Added `load_plugin_textdomain()` for internationalization.
* Extended block supports: align wide/full, anchor, and section margin spacing.
* Documented Google Fonts external service usage and included `src/` source files.
* Updated plugin readme and WordPress.org metadata.

= 0.1.0 =
* Initial release with the Testimonial block.

== Upgrade Notice ==

= 0.2.0 =
Major update: seven new blocks, security hardening, and i18n support. Re-save pages after updating if styles do not appear immediately.
