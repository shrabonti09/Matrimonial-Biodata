const form = document.getElementById("biodataForm");

const validators = {
  name: value => /^[A-Za-z\s]+$/.test(value),
  pob: value => /^[A-Za-z\s]+$/.test(value),
  religion: value => /^[A-Za-z\s]+$/.test(value),
  complexion: value => /^[A-Za-z\s]+$/.test(value),
  height: value => /^[0-9]{1,2}\s?(Feet|feet)\s?[0-9]{0,2}\s?(Inches|inch|inches)?$/.test(value),
  education: value => value.length > 2,
  occupation: value => value.length > 2,
  father: value => /^[A-Za-z\s]+$/.test(value),
  fatherOcc: value => value.length > 2,
  mother: value => /^[A-Za-z\s]+$/.test(value),
  motherOcc: value => value.length > 2,
  brother: value => /^[0-9]+$/.test(value),
  sister: value => /^[0-9]+$/.test(value),
  phone: value => /^[0-9]{10}$/.test(value),
  address: value => value.length > 3
};

// Real-time validation
Object.keys(validators).forEach(id => {
  const input = document.getElementById(id);
  if (!input) return;
  input.addEventListener("input", () => {
    if (validators[id](input.value)) {
      input.classList.add("valid");
      input.classList.remove("error");
    } else {
      input.classList.add("error");
      input.classList.remove("valid");
    }
  });
});

// On submit
form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;

  Object.keys(validators).forEach(id => {
    const input = document.getElementById(id);
    if (input && !validators[id](input.value)) {
      input.classList.add("error");
      input.classList.remove("valid");
      valid = false;
    }
  });

  if (valid) {
    alert("✅ Form submitted successfully!");
    form.reset();
    document.querySelectorAll("input").forEach(i => i.classList.remove("valid"));
  } else {
    alert("⚠️ Please correct the highlighted fields!");
  }
});
