<?php
// This file is generated. Do not modify it manually.
return array(
	'faq-section' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'swiftblock/faq-section',
		'version' => '0.1.0',
		'title' => 'FAQ Section',
		'category' => 'widgets',
		'icon' => 'editor-help',
		'description' => 'Two-column FAQ accordion with glass cards and expandable answers.',
		'example' => array(
			
		),
		'attributes' => array(
			'align' => array(
				'type' => 'string',
				'default' => 'full'
			),
			'label' => array(
				'type' => 'string',
				'default' => 'FAQs'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Frequently Asked Questions'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'The easiest and fastest way to pay tuition and fees to educational institutions, businesses, and government agencies worldwide.'
			),
			'items' => array(
				'type' => 'array',
				'default' => array(
					array(
						'question' => 'How fast can I send money with Pay4me?',
						'answer' => 'Pay4me allows you to transfer money online in minutes.'
					),
					array(
						'question' => 'Is Pay4me secure for international payments?',
						'answer' => 'Yes. We use bank-grade encryption and verified payment partners to keep every transfer safe.'
					),
					array(
						'question' => 'Which countries and institutions are supported?',
						'answer' => 'Pay4me supports thousands of schools, businesses, and government agencies across multiple regions.'
					),
					array(
						'question' => 'What payment methods can I use?',
						'answer' => 'You can pay with debit cards, credit cards, and supported local bank transfer options.'
					),
					array(
						'question' => 'Are there any hidden fees?',
						'answer' => 'All fees are shown upfront before you confirm your payment so there are no surprises.'
					),
					array(
						'question' => 'Can I track my payment status?',
						'answer' => 'Yes. You will receive real-time status updates from submission through confirmation.'
					)
				)
			),
			'defaultOpenIndex' => array(
				'type' => 'number',
				'default' => 0
			),
			'allowMultipleOpen' => array(
				'type' => 'boolean',
				'default' => false
			),
			'sectionBgColor' => array(
				'type' => 'string',
				'default' => '#f0fdf4'
			),
			'accentColor' => array(
				'type' => 'string',
				'default' => '#86efac'
			),
			'labelColor' => array(
				'type' => 'string',
				'default' => '#16a34a'
			),
			'headingColor' => array(
				'type' => 'string',
				'default' => '#0b1c10'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#4b5563'
			),
			'itemBgColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'fontFamily' => array(
				'type' => 'string',
				'default' => 'system-ui, sans-serif'
			),
			'labelFontSize' => array(
				'type' => 'number',
				'default' => 14
			),
			'labelFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'labelFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'headingFontSize' => array(
				'type' => 'number',
				'default' => 48
			),
			'headingFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'headingFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'descriptionFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'questionFontSize' => array(
				'type' => 'number',
				'default' => 17
			),
			'questionFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'questionFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'answerFontSize' => array(
				'type' => 'number',
				'default' => 15
			),
			'answerFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'answerFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingY' => array(
				'type' => 'number',
				'default' => 64
			),
			'sectionPaddingYTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingYMobile' => array(
				'type' => 'number',
				'default' => 40
			),
			'sectionPaddingX' => array(
				'type' => 'number',
				'default' => 24
			),
			'sectionPaddingXTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingXMobile' => array(
				'type' => 'number',
				'default' => 16
			),
			'itemGap' => array(
				'type' => 'number',
				'default' => 12
			),
			'itemGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'itemGapMobile' => array(
				'type' => 'number',
				'default' => 10
			),
			'columnGap' => array(
				'type' => 'number',
				'default' => 48
			),
			'columnGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'columnGapMobile' => array(
				'type' => 'number',
				'default' => 32
			),
			'sectionLayout' => array(
				'type' => 'string',
				'default' => 'full'
			),
			'containerWidth' => array(
				'type' => 'string',
				'default' => '1280'
			),
			'customContainerWidth' => array(
				'type' => 'number',
				'default' => 1280
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => false,
				'blockGap' => false
			)
		),
		'textdomain' => 'swiftblock-elements',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'faq-studio' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'swiftblock/faq-studio',
		'version' => '0.1.0',
		'title' => 'FAQ Studio',
		'category' => 'widgets',
		'icon' => 'editor-help',
		'description' => 'Minimal FAQ with image sidebar, top navigation links, and plus/minus accordion.',
		'example' => array(
			
		),
		'attributes' => array(
			'align' => array(
				'type' => 'string',
				'default' => 'full'
			),
			'headerLeftLabel' => array(
				'type' => 'string',
				'default' => 'General Questions'
			),
			'headerLeftUrl' => array(
				'type' => 'string',
				'default' => '#'
			),
			'headerRightLabel' => array(
				'type' => 'string',
				'default' => 'Contact Us'
			),
			'headerRightUrl' => array(
				'type' => 'string',
				'default' => '#'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Have questions? Find helpful answers to understand Orix and how our process makes design simple.'
			),
			'imageId' => array(
				'type' => 'number',
				'default' => 0
			),
			'imageUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'items' => array(
				'type' => 'array',
				'default' => array(
					array(
						'question' => 'What specific creative and digital services does Orix Studio actually provide?',
						'answer' => 'Orix Studio provides branding, design, web development, and creative solutions customized for businesses needing continuous, professional support across projects.'
					),
					array(
						'question' => 'How quickly can we start a project after subscribing?',
						'answer' => 'Most teams can kick off their first project within a few business days after onboarding and asset handoff.'
					),
					array(
						'question' => 'Can we pause or cancel our monthly subscription without penalties?',
						'answer' => 'Yes. You can pause or cancel according to your plan terms without hidden penalties.'
					),
					array(
						'question' => 'Does the subscription include unlimited revisions on all deliverables?',
						'answer' => 'Revisions are included within each active request so you can refine work until it meets your standards.'
					),
					array(
						'question' => 'How is Orix Studio different from traditional agencies and freelancers?',
						'answer' => 'You get agency-level quality with a flexible subscription model, faster turnaround, and one dedicated creative team.'
					),
					array(
						'question' => 'What types of businesses or teams typically use Orix Studio?',
						'answer' => 'Growing brands, marketing teams, and founders who need ongoing design and development support use Orix Studio.'
					)
				)
			),
			'defaultOpenIndex' => array(
				'type' => 'number',
				'default' => 0
			),
			'allowMultipleOpen' => array(
				'type' => 'boolean',
				'default' => false
			),
			'sectionBgColor' => array(
				'type' => 'string',
				'default' => '#f8f6f2'
			),
			'itemBgColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'accentColor' => array(
				'type' => 'string',
				'default' => '#b8956a'
			),
			'headingColor' => array(
				'type' => 'string',
				'default' => '#121212'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#5a5a5a'
			),
			'linkColor' => array(
				'type' => 'string',
				'default' => '#121212'
			),
			'fontFamily' => array(
				'type' => 'string',
				'default' => 'system-ui, sans-serif'
			),
			'navFontSize' => array(
				'type' => 'number',
				'default' => 15
			),
			'navFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'navFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'descriptionFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'questionFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'questionFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'questionFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'answerFontSize' => array(
				'type' => 'number',
				'default' => 15
			),
			'answerFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'answerFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingY' => array(
				'type' => 'number',
				'default' => 64
			),
			'sectionPaddingYTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingYMobile' => array(
				'type' => 'number',
				'default' => 40
			),
			'sectionPaddingX' => array(
				'type' => 'number',
				'default' => 24
			),
			'sectionPaddingXTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingXMobile' => array(
				'type' => 'number',
				'default' => 16
			),
			'itemGap' => array(
				'type' => 'number',
				'default' => 10
			),
			'itemGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'itemGapMobile' => array(
				'type' => 'number',
				'default' => 8
			),
			'columnGap' => array(
				'type' => 'number',
				'default' => 56
			),
			'columnGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'columnGapMobile' => array(
				'type' => 'number',
				'default' => 32
			),
			'sectionLayout' => array(
				'type' => 'string',
				'default' => 'full'
			),
			'containerWidth' => array(
				'type' => 'string',
				'default' => '1280'
			),
			'customContainerWidth' => array(
				'type' => 'number',
				'default' => 1280
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => false,
				'blockGap' => false
			)
		),
		'textdomain' => 'swiftblock-elements',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'pricing-section' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'swiftblock/pricing-section',
		'version' => '0.1.0',
		'title' => 'Pricing Section',
		'category' => 'widgets',
		'icon' => 'money-alt',
		'description' => 'Three-column pricing table with badge, heading, and feature lists.',
		'example' => array(
			
		),
		'attributes' => array(
			'badgeText' => array(
				'type' => 'string',
				'default' => 'Pricing'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Plans that works best for your <span class="swiftblock-pricing-section__underline">business</span>'
			),
			'plans' => array(
				'type' => 'array',
				'default' => array(
					array(
						'name' => 'Starter',
						'description' => 'Lorem ipsum dolor sit amet consectetur. Cursus mauris tortor facilisis ultrices.',
						'price' => '12',
						'pricePrefix' => '$',
						'priceSuffix' => '/mo',
						'buttonText' => 'Get started',
						'buttonUrl' => '#',
						'featuresHeader' => 'What included:',
						'features' => array(
							'Basic features',
							'Basic integrations',
							'10GB data storage',
							'Limited analytics',
							'2 Workspaces',
							'Chat support'
						),
						'isFeatured' => false
					),
					array(
						'name' => 'Business',
						'description' => 'Lorem ipsum dolor sit amet consectetur. Cursus mauris tortor facilisis ultrices.',
						'price' => '48',
						'pricePrefix' => '$',
						'priceSuffix' => '/mo',
						'buttonText' => 'Get started',
						'buttonUrl' => '#',
						'featuresHeader' => 'Everything in Starter, plus:',
						'features' => array(
							'Business features',
							'Business integrations',
							'15GB data storage',
							'Enhanced analytics',
							'5 workspaces',
							'Priority support'
						),
						'isFeatured' => true
					),
					array(
						'name' => 'Enterprise',
						'description' => 'Lorem ipsum dolor sit amet consectetur. Cursus mauris tortor facilisis ultrices.',
						'price' => '96',
						'pricePrefix' => '$',
						'priceSuffix' => '/mo',
						'buttonText' => 'Get started',
						'buttonUrl' => '#',
						'featuresHeader' => 'Everything in Business, plus:',
						'features' => array(
							'Advanced features',
							'Enterprise integrations',
							'50GB data storage',
							'Unlimited analytics',
							'Unlimited workspaces',
							'Dedicated account manager'
						),
						'isFeatured' => false
					)
				)
			),
			'sectionBgColor' => array(
				'type' => 'string',
				'default' => '#f3f4f6'
			),
			'badgeBgColor' => array(
				'type' => 'string',
				'default' => '#a3ff33'
			),
			'badgeTextColor' => array(
				'type' => 'string',
				'default' => '#0b1c10'
			),
			'headingColor' => array(
				'type' => 'string',
				'default' => '#0b1c10'
			),
			'accentColor' => array(
				'type' => 'string',
				'default' => '#a3ff33'
			),
			'cardBgColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#374151'
			),
			'mutedColor' => array(
				'type' => 'string',
				'default' => '#6b7280'
			),
			'buttonDarkBgColor' => array(
				'type' => 'string',
				'default' => '#0b1c10'
			),
			'buttonDarkTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'buttonAccentBgColor' => array(
				'type' => 'string',
				'default' => '#a3ff33'
			),
			'buttonAccentTextColor' => array(
				'type' => 'string',
				'default' => '#0b1c10'
			),
			'fontFamily' => array(
				'type' => 'string',
				'default' => 'system-ui, sans-serif'
			),
			'headingFontSize' => array(
				'type' => 'number',
				'default' => 48
			),
			'headingFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'headingFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSize' => array(
				'type' => 'number',
				'default' => 15
			),
			'descriptionFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'planNameFontSize' => array(
				'type' => 'number',
				'default' => 22
			),
			'planNameFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'planNameFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'priceFontSize' => array(
				'type' => 'number',
				'default' => 56
			),
			'priceFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'priceFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'featureFontSize' => array(
				'type' => 'number',
				'default' => 15
			),
			'featureFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'featureFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingY' => array(
				'type' => 'number',
				'default' => 64
			),
			'sectionPaddingYTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingYMobile' => array(
				'type' => 'number',
				'default' => 40
			),
			'sectionPaddingX' => array(
				'type' => 'number',
				'default' => 24
			),
			'sectionPaddingXTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingXMobile' => array(
				'type' => 'number',
				'default' => 16
			),
			'cardPadding' => array(
				'type' => 'number',
				'default' => 32
			),
			'cardPaddingTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'cardPaddingMobile' => array(
				'type' => 'number',
				'default' => 24
			),
			'cardGap' => array(
				'type' => 'number',
				'default' => 24
			),
			'cardGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'cardGapMobile' => array(
				'type' => 'number',
				'default' => 20
			),
			'containerWidth' => array(
				'type' => 'string',
				'default' => '1280'
			),
			'customContainerWidth' => array(
				'type' => 'number',
				'default' => 1280
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => false,
				'blockGap' => false
			)
		),
		'textdomain' => 'swiftblock-elements',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'testimonial-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'swiftblock/testimonial',
		'version' => '0.1.0',
		'title' => 'Testimonial Block',
		'category' => 'widgets',
		'icon' => 'format-quote',
		'description' => 'Display a customer testimonial with image, customizable colors, and responsive layout.',
		'example' => array(
			
		),
		'attributes' => array(
			'content' => array(
				'type' => 'string',
				'default' => ''
			),
			'authorName' => array(
				'type' => 'string',
				'default' => ''
			),
			'designation' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageId' => array(
				'type' => 'number',
				'default' => 0
			),
			'imageUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#f3f4f6'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#374151'
			),
			'fontFamily' => array(
				'type' => 'string',
				'default' => 'system-ui, sans-serif'
			),
			'cardPadding' => array(
				'type' => 'number',
				'default' => 24
			),
			'cardPaddingTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'cardPaddingMobile' => array(
				'type' => 'number',
				'default' => 20
			),
			'innerGap' => array(
				'type' => 'number',
				'default' => 20
			),
			'innerGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'innerGapMobile' => array(
				'type' => 'number',
				'default' => 16
			),
			'contentFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'contentFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'contentFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'nameFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'nameFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'nameFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'designationFontSize' => array(
				'type' => 'number',
				'default' => 14
			),
			'designationFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'designationFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => false,
				'blockGap' => false
			)
		),
		'textdomain' => 'swiftblock-elements',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'testimonials-bento' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'swiftblock/testimonials-bento',
		'version' => '0.1.0',
		'title' => 'Testimonials Bento',
		'category' => 'widgets',
		'icon' => 'grid-view',
		'description' => 'Bento grid testimonials section with metrics, ratings, and customizable colors.',
		'example' => array(
			
		),
		'attributes' => array(
			'label' => array(
				'type' => 'string',
				'default' => 'Testimonials'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Results that speaks volume'
			),
			'subHeading' => array(
				'type' => 'string',
				'default' => 'Read success stories'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Find out how our happy clients are raving about us.'
			),
			'cards' => array(
				'type' => 'array',
				'default' => array(
					array(
						'layout' => 'tall',
						'style' => 'light',
						'metric' => '8X',
						'metricLabel' => 'Increase in conversion rate',
						'content' => 'The results we\'ve seen after partnering with this company have exceeded our expectations. From the initial consultation to the ongoing support, their team has been professional, knowledgeable, and dedicated to our success.',
						'authorName' => 'David Callahan',
						'designation' => 'Marketing Director, Spotify',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => '',
						'logoId' => 0,
						'logoUrl' => '',
						'logoAlt' => ''
					),
					array(
						'layout' => 'wide',
						'style' => 'light',
						'metric' => '2X',
						'metricLabel' => 'Increase in lead generation',
						'content' => 'We\'ve seen a remarkable increase in our lead generation since we started using this service. The intuitive interface and powerful features have made it easy for our team to adapt and thrive.',
						'authorName' => 'Sarah Mitchel',
						'designation' => 'Marketing Director, Google',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => '',
						'logoId' => 0,
						'logoUrl' => '',
						'logoAlt' => ''
					),
					array(
						'layout' => 'small',
						'style' => 'light',
						'metric' => '',
						'metricLabel' => '',
						'content' => 'We\'ve seen a remarkable increase in our lead generation since we started using this service. The intuitive interface and powerful features have made it easy for our team to adapt and thrive.',
						'authorName' => 'Tom Becker',
						'designation' => 'Founder, PulseCore',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => '',
						'logoId' => 0,
						'logoUrl' => '',
						'logoAlt' => ''
					),
					array(
						'layout' => 'small',
						'style' => 'dark',
						'metric' => '',
						'metricLabel' => '',
						'content' => 'We\'ve seen a remarkable increase in our lead generation since we started using this service. The intuitive interface and powerful features have made it easy for our team to adapt and thrive.',
						'authorName' => 'Sarah Mitchel',
						'designation' => 'Marketing Director, Google',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => '',
						'logoId' => 0,
						'logoUrl' => '',
						'logoAlt' => ''
					)
				)
			),
			'clientsText' => array(
				'type' => 'string',
				'default' => '1500 satisfied clients love our services'
			),
			'rating' => array(
				'type' => 'string',
				'default' => '4.9'
			),
			'reviewsText' => array(
				'type' => 'string',
				'default' => 'Based on 1.5k reviews'
			),
			'buttonText' => array(
				'type' => 'string',
				'default' => 'View all reviews'
			),
			'buttonUrl' => array(
				'type' => 'string',
				'default' => '#'
			),
			'sectionBgColor' => array(
				'type' => 'string',
				'default' => '#f7f5f2'
			),
			'containerBgColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'cardBgColor' => array(
				'type' => 'string',
				'default' => '#f3f4f6'
			),
			'cardDarkBgColor' => array(
				'type' => 'string',
				'default' => '#1e1e1e'
			),
			'headingColor' => array(
				'type' => 'string',
				'default' => '#111827'
			),
			'subHeadingColor' => array(
				'type' => 'string',
				'default' => '#6b7280'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#374151'
			),
			'accentColor' => array(
				'type' => 'string',
				'default' => '#2b7fff'
			),
			'buttonBgColor' => array(
				'type' => 'string',
				'default' => '#f3f4f6'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#111827'
			),
			'fontFamily' => array(
				'type' => 'string',
				'default' => 'system-ui, sans-serif'
			),
			'headingFontSize' => array(
				'type' => 'number',
				'default' => 48
			),
			'headingFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'headingFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'subHeadingFontSize' => array(
				'type' => 'number',
				'default' => 32
			),
			'subHeadingFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'subHeadingFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSize' => array(
				'type' => 'number',
				'default' => 15
			),
			'descriptionFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'labelFontSize' => array(
				'type' => 'number',
				'default' => 14
			),
			'labelFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'labelFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'metricFontSize' => array(
				'type' => 'number',
				'default' => 48
			),
			'metricFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'metricFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'metricLabelFontSize' => array(
				'type' => 'number',
				'default' => 18
			),
			'metricLabelFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'metricLabelFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'contentFontSize' => array(
				'type' => 'number',
				'default' => 15
			),
			'contentFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'contentFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'nameFontSize' => array(
				'type' => 'number',
				'default' => 15
			),
			'nameFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'nameFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'designationFontSize' => array(
				'type' => 'number',
				'default' => 14
			),
			'designationFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'designationFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'smallCardFontSize' => array(
				'type' => 'number',
				'default' => 13
			),
			'smallCardFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'smallCardFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'buttonFontSize' => array(
				'type' => 'number',
				'default' => 14
			),
			'buttonFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'buttonFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingY' => array(
				'type' => 'number',
				'default' => 48
			),
			'sectionPaddingYTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingYMobile' => array(
				'type' => 'number',
				'default' => 32
			),
			'sectionPaddingX' => array(
				'type' => 'number',
				'default' => 24
			),
			'sectionPaddingXTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingXMobile' => array(
				'type' => 'number',
				'default' => 16
			),
			'containerPadding' => array(
				'type' => 'number',
				'default' => 48
			),
			'containerPaddingTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'containerPaddingMobile' => array(
				'type' => 'number',
				'default' => 32
			),
			'cardPadding' => array(
				'type' => 'number',
				'default' => 24
			),
			'cardPaddingTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'cardPaddingMobile' => array(
				'type' => 'number',
				'default' => 20
			),
			'gridGap' => array(
				'type' => 'number',
				'default' => 20
			),
			'gridGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'gridGapMobile' => array(
				'type' => 'number',
				'default' => 16
			),
			'headerMarginBottom' => array(
				'type' => 'number',
				'default' => 40
			),
			'headerMarginBottomTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'headerMarginBottomMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionLayout' => array(
				'type' => 'string',
				'default' => 'contained'
			),
			'containerWidth' => array(
				'type' => 'string',
				'default' => '1280'
			),
			'customContainerWidth' => array(
				'type' => 'number',
				'default' => 1280
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => false,
				'blockGap' => false
			)
		),
		'textdomain' => 'swiftblock-elements',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'testimonials-section' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'swiftblock/testimonials-section',
		'version' => '0.1.0',
		'title' => 'Testimonials Section',
		'category' => 'widgets',
		'icon' => 'format-quote',
		'description' => 'Pre-designed testimonials section template with editable content, colors, and typography.',
		'example' => array(
			
		),
		'attributes' => array(
			'badgeText' => array(
				'type' => 'string',
				'default' => 'Rated 4/5 by over 1 Lakh users'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Words of praise from others about our presence.'
			),
			'testimonials' => array(
				'type' => 'array',
				'default' => array(
					array(
						'content' => 'Our team\'s productivity soared after we started using this platform. The intuitive interface and powerful features have made our workflow seamless.',
						'authorName' => 'Isabella Rodriguez',
						'designation' => 'CEO and Co-founder of ABC Company',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => ''
					),
					array(
						'content' => 'The support team is exceptional, always ready to assist. This platform has been a game-changer for our business operations and growth.',
						'authorName' => 'Marcus Chen',
						'designation' => 'Marketing Manager at XYZ Company',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => ''
					),
					array(
						'content' => 'We\'ve seen a significant increase in our sales since implementing this solution. The analytics and insights have helped us make better decisions.',
						'authorName' => 'Sarah Johnson',
						'designation' => 'Head of Sales at QW Company',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => ''
					),
					array(
						'content' => 'The customization options are fantastic. We\'ve tailored the platform to fit our unique needs perfectly, and our team loves using it every day.',
						'authorName' => 'Elena Rodriguez',
						'designation' => 'Founder of Dummy Company',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => ''
					)
				)
			),
			'sectionBgColor' => array(
				'type' => 'string',
				'default' => '#f7f5f2'
			),
			'containerBgColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'cardBgColor' => array(
				'type' => 'string',
				'default' => '#f3f4f6'
			),
			'headingColor' => array(
				'type' => 'string',
				'default' => '#111827'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#374151'
			),
			'accentColor' => array(
				'type' => 'string',
				'default' => '#2b7fff'
			),
			'badgeBgColor' => array(
				'type' => 'string',
				'default' => '#111827'
			),
			'badgeTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'fontFamily' => array(
				'type' => 'string',
				'default' => 'system-ui, sans-serif'
			),
			'headingFontSize' => array(
				'type' => 'number',
				'default' => 40
			),
			'headingFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'headingFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'contentFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'contentFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'contentFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'nameFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'nameFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'nameFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'designationFontSize' => array(
				'type' => 'number',
				'default' => 14
			),
			'designationFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'designationFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingY' => array(
				'type' => 'number',
				'default' => 48
			),
			'sectionPaddingYTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingYMobile' => array(
				'type' => 'number',
				'default' => 32
			),
			'containerPadding' => array(
				'type' => 'number',
				'default' => 48
			),
			'containerPaddingTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'containerPaddingMobile' => array(
				'type' => 'number',
				'default' => 32
			),
			'cardPadding' => array(
				'type' => 'number',
				'default' => 24
			),
			'cardPaddingTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'cardPaddingMobile' => array(
				'type' => 'number',
				'default' => 20
			),
			'cardGap' => array(
				'type' => 'number',
				'default' => 20
			),
			'cardGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'cardGapMobile' => array(
				'type' => 'number',
				'default' => 16
			),
			'sliderDuration' => array(
				'type' => 'number',
				'default' => 60
			),
			'sectionLayout' => array(
				'type' => 'string',
				'default' => 'contained'
			),
			'containerWidth' => array(
				'type' => 'string',
				'default' => '1280'
			),
			'customContainerWidth' => array(
				'type' => 'number',
				'default' => 1280
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => false,
				'blockGap' => false
			)
		),
		'textdomain' => 'swiftblock-elements',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'testimonials-slider' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'swiftblock/testimonials-slider',
		'version' => '0.1.0',
		'title' => 'Testimonials Slider',
		'category' => 'widgets',
		'icon' => 'slides',
		'description' => 'Two-column testimonial slider with heading, navigation arrows, and editable slides.',
		'example' => array(
			
		),
		'attributes' => array(
			'heading' => array(
				'type' => 'string',
				'default' => 'From our <strong>community.</strong>'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Here\'s what other subscribers had to say about Production Online.'
			),
			'testimonials' => array(
				'type' => 'array',
				'default' => array(
					array(
						'content' => 'Production Online has helped me become a better musician and producer than I ever thought possible.',
						'authorName' => 'Kyle Weznick',
						'designation' => 'Media Director, Turn Around Music Group',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => ''
					),
					array(
						'content' => 'The courses are practical, well structured, and immediately useful in real production workflows.',
						'authorName' => 'Sarah Mitchell',
						'designation' => 'Audio Engineer, Studio North',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => ''
					),
					array(
						'content' => 'I finally understand mixing and mastering in a way that actually sticks. Highly recommended.',
						'authorName' => 'James Porter',
						'designation' => 'Independent Producer',
						'imageId' => 0,
						'imageUrl' => '',
						'imageAlt' => ''
					)
				)
			),
			'sectionBgColor' => array(
				'type' => 'string',
				'default' => '#f7f5f2'
			),
			'cardBgColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'headingColor' => array(
				'type' => 'string',
				'default' => '#111827'
			),
			'descriptionColor' => array(
				'type' => 'string',
				'default' => '#6b7280'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#374151'
			),
			'accentColor' => array(
				'type' => 'string',
				'default' => '#2b7fff'
			),
			'buttonBorderColor' => array(
				'type' => 'string',
				'default' => '#cbd5e1'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#111827'
			),
			'fontFamily' => array(
				'type' => 'string',
				'default' => 'system-ui, sans-serif'
			),
			'headingFontSize' => array(
				'type' => 'number',
				'default' => 48
			),
			'headingFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'headingFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'descriptionFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'descriptionFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'contentFontSize' => array(
				'type' => 'number',
				'default' => 22
			),
			'contentFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'contentFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'nameFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'nameFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'nameFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'designationFontSize' => array(
				'type' => 'number',
				'default' => 14
			),
			'designationFontSizeTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'designationFontSizeMobile' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingY' => array(
				'type' => 'number',
				'default' => 48
			),
			'sectionPaddingYTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingYMobile' => array(
				'type' => 'number',
				'default' => 32
			),
			'sectionPaddingX' => array(
				'type' => 'number',
				'default' => 24
			),
			'sectionPaddingXTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'sectionPaddingXMobile' => array(
				'type' => 'number',
				'default' => 16
			),
			'columnGap' => array(
				'type' => 'number',
				'default' => 48
			),
			'columnGapTablet' => array(
				'type' => 'number',
				'default' => 0
			),
			'columnGapMobile' => array(
				'type' => 'number',
				'default' => 32
			),
			'containerWidth' => array(
				'type' => 'string',
				'default' => '1280'
			),
			'customContainerWidth' => array(
				'type' => 'number',
				'default' => 1280
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => false,
				'blockGap' => false
			)
		),
		'textdomain' => 'swiftblock-elements',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'render' => 'file:./render.php'
	)
);
