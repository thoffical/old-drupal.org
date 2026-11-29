var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opener = _____WB$wombat$assign$function_____("opener");
(function ($) {
  $(document).ready(function() {
    var windowsize = $(window).width(),
      contentWidth = $('#content').width();
    var machineName = $("#banner").find('.cta a').attr('class');
    var storage = localStorage.getItem(machineName);

    if (storage != 'closed') {
      $("#banner").css('display', 'block').prepend( "<a class='close'>Close</a>" );
      $(".close").click(function() {
        $('#banner').hide();
        localStorage.setItem(machineName, 'closed');
      });
    }

    if ($('body.drupalorg-site-api').length) {
      var $apiFunctionSignature = $('#api-function-signature'),
        apiFunctionSignatureWidth = $apiFunctionSignature.width();

      if (apiFunctionSignatureWidth > contentWidth || (apiFunctionSignatureWidth < 500 && apiFunctionSignatureWidth === contentWidth)) {
        $apiFunctionSignature.addClass('mobile-table');
      }

      // Use mobile tables for narrow views tables.
      $('table.views-table').each(function() {
        var $this = $(this);
        if ($this.width() < 500 && $this.width() === contentWidth) {
          $this.addClass('mobile-table');
        }
      });
    }
    else {
      $('table').not('#forum table').not('.page-user-track table').not('#project-usage-project-releases').each(function() {
        var $this = $(this);

        if ($this.parents('#drupalorg-issue-credit-form').length) {
          // Do not use mobile tables for Credit & Comitting.
          return;
        }

        if (this.id === 'project-usage-project-api') {
          // Do not use mobile tables on project usage.
          return;
        }

        if ($this.hasClass('project-issue') && windowsize >= 760) {
          // Do not use mobile tables issue tables on wider screens.
          return;
        }

        // If the table is wider than the width of the window.
        if ($this.width() > windowsize) {
          $this.addClass('mobile-table');
        }
      });
    }

    if ($('body.node-type-guide').length || $('body.node-type-documentation').length) {
      $("#tabs").addClass('js');
      $("#tabs ul li:first-child").prepend( "<span class='toggle'>Toggle</span>" );
      $(".toggle").click(function() {
        $('#tabs').toggleClass('clicked')
      });
    }

    // Main navigation menu accessibility.
    $('#navigation-inner .button > a, #navigation-inner .expanded > a:first-child').attr('aria-expanded', 'false').focus(function (e) {
      // Delay to reduce double-triggering with click event.
      setTimeout(function () {
        e.target.parentElement.classList.add('menu-expanded');
        e.target.setAttribute('aria-expanded', 'true');
      }, 100);
    }).click(function (e) {
      e.target.parentElement.classList.toggle('menu-expanded');
      e.target.setAttribute('aria-expanded', e.target.parentElement.classList.contains('menu-expanded') ? 'true' : 'false');
      e.preventDefault();
    }).parent().find('a').andSelf().blur(function () {
      // Wait for next element to gain focus.
      setTimeout(function () {
        var trigger = document.querySelector('#navigation-inner .menu-expanded');
        // Check if focused element is still in the expanded menu.
        if (trigger !== null && !trigger.contains(document.activeElement)) {
          trigger.classList.remove('menu-expanded');
          trigger.querySelector(':scope > a:first-child').setAttribute('aria-expanded', 'false');
        }
      }, 10);
    });

    // Click to expand search.
    const searchForm = document.querySelector('#search-block-form');
    if (searchForm !== null) {
      searchForm.addEventListener('submit', function (e) {
        const header = this.closest('#nav-header');
        if (!header.classList.contains('search-expanded')) {
          e.preventDefault();
          header.classList.add('search-expanded');
          setTimeout(function () {
            searchForm.querySelector('input[type="text"]').focus();
          });
        }
      })
      searchForm.addEventListener('blur', function () {
        // Wait for next element to gain focus.
        setTimeout(function () {
          var trigger = document.querySelector('#nav-header.search-expanded');
          // Check if focused element is still in the expanded menu.
          if (trigger !== null && !trigger.querySelector('#search-block-form').contains(document.activeElement)) {
            trigger.classList.remove('search-expanded');
          }
        }, 150);
      }, true);
      // Skip to search a11y link.
      document.querySelector('.skip-link-search').addEventListener('click', function (e) {
        searchForm.querySelector('input[name="submit"]').click();
        e.preventDefault();
      });
    }

    // Accordion.
    document.querySelectorAll('.accordion > h3').forEach(function (header) {
      var content = header.nextElementSibling,
        id = header.getAttribute('id'),
        contentId = id + '-content';

      header.parentNode.classList.add('accordion-processed');
      content.setAttribute('id', contentId);
      content.setAttribute('hidden', '');
      header.innerHTML = '<button aria-expanded="false" aria-controls="' + Drupal.checkPlain(contentId) + '">' + header.innerHTML + '</button>';
      header.querySelector('button').addEventListener('click', function (e) {
        if (e.target.getAttribute('aria-expanded') === 'true') {
          e.target.setAttribute('aria-expanded', 'false');
          e.target.parentNode.nextElementSibling.setAttribute('hidden', '');
        }
        else {
          e.target.setAttribute('aria-expanded', 'true');
          e.target.parentNode.nextElementSibling.removeAttribute('hidden');
          history.replaceState(null, null, '#' + e.target.parentNode.getAttribute('id'));
        }
      });

      // Expand if linked to with hash.
      if (window.location.hash === '#' + id) {
        header.querySelector('button').click();
      }
    });

    // See more (org pages for now)
    const collapsibles = Array.from(document.querySelectorAll('.drupalorg-inline-collapsible'));
    for (var i = 0; i < collapsibles.length; i++) {
      const seeMore = document.createElement('button');
      seeMore.classList.add('see-more');
      collapsibles[i].insertAdjacentElement('beforeend', seeMore);
      seeMore.addEventListener('click', function (e) {
        const classes = e.target.previousSibling.classList;
        if (classes.contains('collapsed')) {
          this.innerHTML= Drupal.t(" - See less");
          classes.remove('collapsed');
        }
        else {
          this.innerHTML = Drupal.t(" + See more");
          classes.add('collapsed');
        }
      });
      seeMore.click();
    }
  });
})(jQuery);

;/*})'"*/
;/*})'"*/

}

/*
     FILE ARCHIVED ON 10:28:22 Nov 29, 2024 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 08:34:12 Nov 29, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 1.66
  load_resource: 193.416
  PetaboxLoader3.datanode: 54.086
*/