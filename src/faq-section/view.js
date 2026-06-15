/**
 * FAQ Section — front-end accordion interactivity.
 * Compiles to build/faq-section/view.js
 */
document.querySelectorAll( '.wp-block-swiftblock-faq-section' ).forEach( ( section ) => {
	const items = section.querySelectorAll( '.swiftblock-faq-section__item' );
	if ( ! items.length ) {
		return;
	}

	const allowMultiple = section.dataset.allowMultiple === 'true';
	const defaultOpen = parseInt( section.dataset.defaultOpen, 10 );

	const setOpen = ( item, isOpen ) => {
		const trigger = item.querySelector( '.swiftblock-faq-section__trigger' );
		const panel = item.querySelector( '.swiftblock-faq-section__panel' );
		const toggle = item.querySelector( '.swiftblock-faq-section__toggle' );

		item.classList.toggle( 'is-open', isOpen );

		if ( trigger ) {
			trigger.setAttribute( 'aria-expanded', isOpen ? 'true' : 'false' );
		}
		if ( panel ) {
			panel.hidden = ! isOpen;
		}
		if ( toggle ) {
			const path = toggle.querySelector( 'path' );
			if ( path ) {
				path.setAttribute(
					'd',
					isOpen ? 'M8 14l4-4 4 4' : 'M8 10l4 4 4-4'
				);
			}
		}
	};

	items.forEach( ( item, index ) => {
		const trigger = item.querySelector( '.swiftblock-faq-section__trigger' );
		const startOpen = ! Number.isNaN( defaultOpen ) && defaultOpen === index;
		setOpen( item, startOpen );

		trigger?.addEventListener( 'click', () => {
			const isOpen = item.classList.contains( 'is-open' );
			if ( ! allowMultiple ) {
				items.forEach( ( other ) => {
					if ( other !== item ) {
						setOpen( other, false );
					}
				} );
			}
			setOpen( item, ! isOpen );
		} );
	} );
} );
