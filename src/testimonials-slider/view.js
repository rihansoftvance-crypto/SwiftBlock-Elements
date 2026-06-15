/**
 * Testimonials Slider — front-end slide navigation.
 * Compiles to build/testimonials-slider/view.js
 */
document
	.querySelectorAll( '.wp-block-swiftblock-testimonials-slider' )
	.forEach( ( section ) => {
		const slides = section.querySelectorAll( '.swiftblock-testimonials-slider__slide' );
		if ( ! slides.length ) {
			return;
		}

		const prevButton = section.querySelector( '[data-slider-action="prev"]' );
		const nextButton = section.querySelector( '[data-slider-action="next"]' );
		const counter = section.querySelector( '.swiftblock-testimonials-slider__counter-current' );
		let activeIndex = 0;

		const goToSlide = ( index ) => {
			activeIndex = ( index + slides.length ) % slides.length;
			slides.forEach( ( slide, slideIndex ) => {
				const isActive = slideIndex === activeIndex;
				slide.classList.toggle( 'is-active', isActive );
				slide.setAttribute( 'aria-hidden', isActive ? 'false' : 'true' );
			} );
			section.dataset.activeSlide = String( activeIndex );
			if ( counter ) {
				counter.textContent = String( activeIndex + 1 ).padStart( 2, '0' );
			}
			if ( prevButton ) {
				prevButton.disabled = slides.length <= 1;
			}
			if ( nextButton ) {
				nextButton.disabled = slides.length <= 1;
			}
		};

		prevButton?.addEventListener( 'click', () => goToSlide( activeIndex - 1 ) );
		nextButton?.addEventListener( 'click', () => goToSlide( activeIndex + 1 ) );
		goToSlide( 0 );
	} );
