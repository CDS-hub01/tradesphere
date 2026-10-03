// contact.js
// Page controller for contact.html. Handles the contact form's submit
// event. Since this is a front-end-only demo with no real backend to
// send messages to, this stops the browser's default page-reloading
// submission behavior and shows a confirmation toast instead.

import { showToast } from "../ui/toast.js";

const handleContactSubmit = (event) => {
  // Stops the browser's default form submission, which would otherwise
  // reload the page with form data appended to the URL as a query
  // string, since the form has no "action" attribute.
  event.preventDefault();

  const form = event.target;

  // The form has novalidate, which turns off the browser's automatic
  // validation popups, but checkValidity() still works when called
  // manually, letting us catch missing/invalid required fields ourselves.
  if (!form.checkValidity()) {
    showToast("Please fill in all required fields.", "error");
    return;
  }

  showToast(
    "Message sent. We'll get back to you within 1 business day.",
    "success",
  );

  form.reset();
};

const init = () => {
  const form = document.getElementById("contact-form");

  if (!form) {
    return;
  }

  form.addEventListener("submit", handleContactSubmit);
};

init();
