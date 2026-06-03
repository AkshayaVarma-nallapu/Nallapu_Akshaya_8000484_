$(document).ready(function()
{
    $('#registerBtn').click(function()
    {
        $('#message').html(
        "Registration Successful!"
        );

        $('#eventCard').fadeOut(1000);

        $('#eventCard').fadeIn(1000);
    });
});