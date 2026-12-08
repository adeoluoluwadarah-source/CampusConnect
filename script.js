// The browser checks the form before it calls this function.
function showMessage() {
    var confirmation = "Thanks! Your CampusConnect demo form was submitted.";
    document.getElementById("formResult").innerHTML = confirmation;
    alert(confirmation);
}

// Remove the last confirmation when someone edits or clears the form.
function clearMessage() {
    document.getElementById("formResult").innerHTML = "";
}
