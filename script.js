let totalRegistrations = 0;

function showForm() {

  document.getElementById("formBox").style.display =
    "block";

}

function showPaymentOptions() {

  let ticket =
    document.getElementById("ticketType").value;

  if (ticket == "Paid") {

    document.getElementById("paymentBox").style.display =
      "block";

  }

  else {

    document.getElementById("paymentBox").style.display =
      "none";

  }

}

function registerEvent() {

  let name =
    document.getElementById("studentName").value;

  let year =
    document.getElementById("year").value;

  let branch =
    document.getElementById("branch").value;

  let reg =
    document.getElementById("regNumber").value;

  let ticket =
    document.getElementById("ticketType").value;

  let payment =
    document.getElementById("paymentMethod").value;

  if (
    name == "" ||
    year == "" ||
    branch == "" ||
    reg == "" ||
    ticket == ""
  ) {

    document.getElementById("message").innerHTML =
      "Please Fill All Details";

    return;

  }

  totalRegistrations++;

  document.getElementById("count").innerHTML =
    totalRegistrations;

  let registrationID =
    "EVT" + Math.floor(Math.random() * 100000);

  if (ticket == "Free") {

    document.getElementById("message").innerHTML =
      "Free Registration Successful";

  }

  else {

    document.getElementById("message").innerHTML =
      "Payment Successful using " + payment;

  }

  document.getElementById("ticket").innerHTML =
    "Name: " + name +
    "<br>Registration ID: " + registrationID +
    "<br>Status: Confirmed" +
    "<br>Agenda Day: 15 June 2026";

}