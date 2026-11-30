// Allows for a pop-up message to appear for confirmation of an Email being sent
// Code sourced from (For Assessment 3, hence why resources from the same place, will have a letter signifiying which resourece it comes from. It will double up as Assessment 2 also had multiple instances of W3Schools for example)
// W3Schools, https://www.w3schools.com/js/js_popup.asp, n.d.-c, W3Schools, https://www.w3schools.com/jsref/met_loc_reload.asp, n.d.-d 
function AreYouSure() {
  if (confirm("Are you sure you wish to send this Emai?")) {
  } else {
    window.location.reload();
  }
}

// Creates a function where each form will be validated using custom parameters
// Sets it so all fields must be filled and all forms must follow their designated length
// The name requirement was retrieved from W3Schools, https://www.w3schools.com/js/js_validation.asp, n.d-b
// Other if statements which contain namefield.length for example used Gemini AI to create as I could not find any other solution
// It allows for input fields to not go under or over a given length

function validateForm() {
  let namefield = document.forms["Eform"]["name"].value;
  if (namefield == "") {
    alert("Name must be filled out");
    return false;
  }
  
if (namefield.length < 2 || namefield.length > 50) {
  alert("Name must be between 2 and 50 characters");
  return false;
}

// Ceates varible called matches and sees if it matches with certain parameters (if it contains numbers)
// If it does contain numbers, reject the input and make the user try again
// Code acquired from user Starx, https://stackoverflow.com/questions/5778020/check-whether-an-input-string-contains-a-number-in-javascript, Starx 2011
var matches = namefield.match(/\d+/g);
if (matches != null) {
    alert('Names cannot contain numbers');
  return false;
}

let emailfield = document.forms["Eform"]["email"].value;
  if (emailfield == "") {
    alert("Email must be filled out");
    return false;
  }

  if (emailfield.length < 5 || emailfield.length > 100) {
  alert("Email must be between 5 and 100 characters");
  return false;

  }

  let subjectfield = document.forms["Eform"]["_subject"].value;
  if (subjectfield == "") {
    alert("Subject must be filled out");
    return false;
  }

if (subjectfield.length < 5 || subjectfield.length > 80) {
  alert("Subject must be between 5 and 80 characters");
  return false;
}

  let bodyfield = document.forms["Eform"]["message"].value;
  if (bodyfield == "") {
    alert("Body must be filled out");
    return false;
  }

  if (bodyfield.length < 5 || bodyfield.length > 500) {
  alert("Body must be between 5 and 500 characters");
  return false;
}
}