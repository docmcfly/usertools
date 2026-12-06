/**
 *
 * This file is part of the "user tools" Extension for TYPO3 CMS.
 *
 * For the full copyright and license information, please read the
 * LICENSE.txt file that was distributed with this source code.
 *
 * (c) 2025-2026 C. Gogolin <service@cylancer.net>
 *
 */

(function () {
	'use strict';

	const input = document.getElementById('fastSearch');
	const button = document.getElementById('fastSearchButton');
	if (!input || !button) {
		return;
	}

	function search() {
		// First and last name are separated by a non-breaking space in the list.
		const pattern = input.value.trim().toUpperCase().replaceAll(' ', ' ');
		if (pattern === '') {
			return;
		}
		for (const element of document.querySelectorAll('.fullName')) {
			if (element.textContent.toUpperCase().includes(pattern)) {
				element.scrollIntoView({ block: 'start', behavior: 'smooth' });
				return;
			}
		}
	}

	button.addEventListener('click', search);
	input.addEventListener('keydown', function (event) {
		if (event.key === 'Enter') {
			event.preventDefault();
			search();
		}
	});
})();
