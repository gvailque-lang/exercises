$(document).ready(function() {
    $("#magicBtn").click(function() {
        $("#box").animate({
            width: "200px",
            height: "200px",
            opacity: 0.5
        }, 1000)
        .animate({
            width: "100px",
            height: "100px",
            opacity: 1
        }, 1000);
    });

    $("#box").hover(
        function() {
            $(this).css("background-color", "purple");
        },
        function() {
            $(this).css("background-color", "teal");
        }
    );
});