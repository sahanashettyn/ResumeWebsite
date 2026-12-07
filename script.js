
$(document).ready(function() {

    // Welcome button using jQuery
    $("#welcomeBtn").click(function() {
        $("#message").text(
            "Welcome to my Resume and Biodata Website!"
        );
    });

    // Contact form submission
    $("#contactForm").submit(function(event) {

        event.preventDefault();

        var name = $("#name").val();
        var email = $("#email").val();
        var message = $("#userMessage").val();

        if (name === "" || email === "" || message === "") {

            $("#formMessage").text(
                "Please fill all the fields."
            );

        } else {

            $("#formMessage").text(
                "Thank you, " + name +
                "! Your message has been submitted successfully."
            );

            $("#contactForm")[0].reset();
        }

    });

    // jQuery animation for headings
    $(".container h2").click(function() {
        $(this).next().slideToggle();
    });

});
