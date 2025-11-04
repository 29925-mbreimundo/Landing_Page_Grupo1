/* Toggle: muestra/oculta el contenido ya embebido en #dynamicContent */
$(function() {
	var $content = $('#dynamicContent');

	$(document).on('click', '#grupo2-link', function(e) {
		e.preventDefault();
		if ($content.is(':hidden')) {
			$content.slideDown();
		} else {
			$content.slideUp();
		}
	});
});

