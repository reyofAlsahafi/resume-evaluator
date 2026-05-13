const form = document.getElementById("resume-form");
const jobDescription = document.getElementById("job-description");
const promptInput = document.getElementById("prompt");
const resumeInput = document.getElementById("resume");
const results = document.getElementById("results");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const jobText = jobDescription.value.trim();
  const promptText = promptInput.value.trim();
  const file = resumeInput.files[0];

  if (jobText === "") {
    results.textContent = "Please enter a job description.";
    return;
  }

  if (!file) {
    results.textContent = "Please upload a PDF resume.";
    return;
  }

  results.textContent = `Evaluating ${file.name} against the job description... (ChatGPT integration coming in Stage 5)`;
});