// Allows for a pop-up message to appear for confirmation of an Email being sent
// Code sourced from (For Assessment 3, hence why resources from the same place, will have a letter signifiying which resourece it comes from. It will double up as Assessment 2 also had multiple instances of W3Schools for example)
// W3Schools, https://www.w3schools.com/js/js_popup.asp, n.d.-a, W3Schools, https://www.w3schools.com/jsref/met_loc_reload.asp, n.d.-b 
function AreYouSure() {
  if (confirm("Are you sure you wish to send this Emai?")) {
  } else {
    window.location.reload();
  }
}