function showFact() {
  var facts = [
    "Corbett was India's first national park, set up in 1936.",
    "Kaziranga has the world's largest population of Indian one-horned rhinos.",
    "Gir is the only natural home of the Asiatic lion.",
    "India is home to about 70% of the world's wild tigers."
  ];
  var n = Math.floor(Math.random() * facts.length);   // random number 0 to 3
  document.getElementById("fact").innerText = facts[n];
}

// Feature 2 (Parks page): search the table and filter by state
function searchParks() {
  var text = document.getElementById("search").value.toLowerCase();
  var state = document.getElementById("state").value;
  var rows = document.getElementById("parkTable").getElementsByTagName("tr");
  var count = 0;

  for (var i = 1; i < rows.length; i++) {          // start at 1 to skip the heading row
    var rowText = rows[i].innerText.toLowerCase();
    var rowState = rows[i].cells[1].innerText;

    if (rowText.indexOf(text) != -1 && (state == "" || rowState == state)) {
      rows[i].style.display = "";                  // show row
      count++;
    } else {
      rows[i].style.display = "none";              // hide row
    }
  }
  document.getElementById("count").innerText = count + " park(s) shown";
}

// Feature 3 (Wildlife page): show animals of one category
function filterAnimals(category) {
  var animals = document.getElementsByClassName("animal");

  for (var i = 0; i < animals.length; i++) {
    if (category == "all" || animals[i].getAttribute("data-cat") == category) {
      animals[i].style.display = "block";
    } else {
      animals[i].style.display = "none";
    }
  }
}

// Feature 4 (Guidelines page): update progress bar when a checkbox is ticked
function updateProgress() {
  var boxes = document.getElementsByClassName("check");
  var done = 0;

  for (var i = 0; i < boxes.length; i++) {
    if (boxes[i].checked) {
      done++;
    }
  }
  var percent = Math.round(done / boxes.length * 100);
  document.getElementById("bar").value = percent;
  document.getElementById("pct").innerText = percent + "% ready";
}

// Feature 5 (Plan a Visit page): form validation
function validateForm() {
  var ok = true;
  var name = document.getElementById("fullname").value.trim();
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var park = document.getElementById("park").value;
  var date = document.getElementById("date").value;
  var people = document.getElementById("people").value;

  // clear old error messages
  var errors = document.getElementsByClassName("err");
  for (var i = 0; i < errors.length; i++) {
    errors[i].innerText = "";
  }
  document.getElementById("success").style.display = "none";

  // check each field
  if (name.length < 3) {
    document.getElementById("e-fullname").innerText = "Name must have at least 3 letters.";
    ok = false;
  }
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    document.getElementById("e-email").innerText = "Enter a valid email, like name@example.com.";
    ok = false;
  }
  if (phone.length != 10 || isNaN(phone)) {
    document.getElementById("e-phone").innerText = "Mobile number must be exactly 10 digits.";
    ok = false;
  }
  if (park == "") {
    document.getElementById("e-park").innerText = "Please choose a park.";
    ok = false;
  }
  if (date == "") {
    document.getElementById("e-date").innerText = "Please choose a visit date.";
    ok = false;
  }
  if (people < 1 || people > 10) {
    document.getElementById("e-people").innerText = "Visitors must be between 1 and 10.";
    ok = false;
  }

  // if everything is correct, show a success message
  if (ok) {
    var msg = document.getElementById("success");
    msg.innerText = "Thank you, " + name + "! Your enquiry for " + park + " has been recorded.";
    msg.style.display = "block";
    document.getElementById("visitForm").reset();
  }
  return false;   // stops the page from reloading
}
