$(document).ready(function() {
    var envelope = $("#envelope");
    var btn_open = $("#open");
    var btn_reset = $("#reset");

    envelope.click(function() {
        if (envelope.hasClass("open")) {
            close();
        } else {
            open();
        }
    });

    btn_open.click(function() {
        open();
    });

    btn_reset.click(function() {
        if (envelope.hasClass("open")) {
            close();
        } else {
            open();
        }
    });

    function open() {
        envelope.addClass("open")
            .removeClass("close");
        btn_reset.text("Close");
    }

    function close() {
        envelope.addClass("close")
            .removeClass("open");
        btn_reset.text("opennnn!");
    }
});