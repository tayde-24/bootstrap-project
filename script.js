$(function() {
    $('.learn-more').on('click', function() {
        const $info = $(this).siblings('.more-info');
        $info.slideToggle(200);
        const isOpen = $(this).text() === "Learn more";
        $(this).text(isOpen ? "Show less" : "Learn more");
    })
})