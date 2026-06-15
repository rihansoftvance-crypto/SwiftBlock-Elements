/**
 * FAQ Studio — front-end accordion interactivity.
 * Compiles to build/faq-studio/view.js
 */
const OPEN_ICON =
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M5 5l10 10M15 5L5 15"/></svg>';
const CLOSED_ICON =
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M10 4v12M4 10h12"/></svg>';

document.querySelectorAll( '.wp-block-swiftblock-faq-studio' ).forEach( ( section ) => {
	const items = section.querySelectorAll( '.swiftblock-faq-studio__item' );
	if ( ! items.length ) {
		return;
	}

	const allowMultiple = section.dataset.allowMultiple === 'true';
	const defaultOpen = parseInt( section.dataset.defaultOpen, 10 );

	const setOpen = ( item, isOpen ) => {
		const trigger = item.querySelector( '.swiftblock-faq-studio__trigger' );
		const panel = item.querySelector( '.swiftblock-faq-studio__panel' );
		const icon = item.querySelector( '.swiftblock-faq-studio__toggle-icon' );

		item.classList.toggle( 'is-open', isOpen );

		if ( trigger ) {
			trigger.setAttribute( 'aria-expanded', isOpen ? 'true' : 'false' );
		}
		if ( panel ) {
			panel.hidden = ! isOpen;
		}
		if ( icon ) {
			icon.innerHTML = isOpen ? OPEN_ICON : CLOSED_ICON;
		}
	};

	items.forEach( ( item, index ) => {
		const trigger = item.querySelector( '.swiftblock-faq-studio__trigger' );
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
