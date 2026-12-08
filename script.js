function showMessage(event) {
    event.preventDefault();
    var result = document.getElementById("formResult");
    if (!contactForm.checkValidity()) {
        var field = contactForm.querySelector("[required]:invalid");
        var message = field.validationMessage;
        if (field.validity.patternMismatch) {
            message = field.title;
        }
        result.className = "form-error";
        result.textContent = message;
        alert(message);
        field.focus();
        return;
    }
    var confirmation = "Thanks! Your CampusConnect demo form was submitted.";
    result.className = "";
    result.textContent = confirmation;
    alert(confirmation);
}

// Remove the last confirmation when someone edits or clears the form.
function clearMessage() {
    document.getElementById("formResult").textContent = "";
}

var contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", showMessage);
    contactForm.addEventListener("input", clearMessage);
    contactForm.addEventListener("reset", clearMessage);
    // The submit handler checks the HTML rules and explains the first error.
    contactForm.noValidate = true;
}

// Each footer shows the modification date the browser has for that page.
document.getElementById("lastUpdated").innerHTML = document.lastModified;

function showClock() {
    var now = new Date();
    document.getElementById("eventClock").innerHTML =
        now.toLocaleDateString() + " at " + now.toLocaleTimeString();
}

// The clock sits above the timetable on Events.
if (document.getElementById("eventClock")) {
    showClock();
    setInterval(showClock, 1000);
}
