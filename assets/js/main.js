(function ($) {
	"use strict";

    jQuery(document).ready(function($){




		$(".menu_trigger").click(function() {  //use a class, since your ID gets mangled
			$('.header-right').addClass("active");      //add the class to the clicked element
		});
		$(".menu_close").click(function() {  //use a class, since your ID gets mangled
			$('.header-right').removeClass("active");      //add the class to the clicked element
		});


		Fancybox.bind("[data-fancybox='gallery']", {
			// Custom options
			infinite: true,
			Thumbs: false
		  });
		
	});





}(jQuery));	