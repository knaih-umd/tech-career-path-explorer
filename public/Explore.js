async function searchJobs() {
  const interest = document.getElementById("interest").value;

  await fetch(`/api/jobs?q=${interest}`)
    .then((result) => result.json())
    .then((resultJson) => {
      console.log("Result JSON", resultJson);

      const jobResults = document.getElementById("jobResults");
      jobResults.innerHTML = "";

      if (!Array.isArray(resultJson)) {
        jobResults.textContent = "Unable to retrieve jobs.";
        displayChart([]);
        return;
      }

      if (resultJson.length === 0) {
        jobResults.textContent = "No jobs found.";
        displayChart([]);
        return;
      }

      resultJson.forEach((job) => {
        const jobCard = document.createElement("div");
        jobCard.setAttribute("class", "job-card");

        const jobTitle = document.createElement("h3");
        jobTitle.textContent = job["title"];

        const jobCompany = document.createElement("p");
        jobCompany.textContent = "Company: " + job["company"];

        const jobLocation = document.createElement("p");
        jobLocation.textContent =
          "Location: " + (job["location"] || "Not listed");

        const jobSalary = document.createElement("p");
        jobSalary.textContent =
          "Salary: " + (job["salary_range"] || "Not listed");

        jobCard.appendChild(jobTitle);
        jobCard.appendChild(jobCompany);
        jobCard.appendChild(jobLocation);
        jobCard.appendChild(jobSalary);

        const saveButton = document.createElement("button");
        saveButton.textContent = "Save Career";
        saveButton.onclick = function () {
          saveCareer(job);
        };

        jobCard.appendChild(saveButton);
        jobResults.appendChild(jobCard);
      });

      displayChart(resultJson);
    });
}

async function saveCareer(job) {
  const response = await fetch("/api/saved-careers", {
    method: "POST",
    body: JSON.stringify({
      title: job["title"],
      company: job["company"],
      location: job["location"],
      category: job["category"],
      job_url: job["source_url"],
    }),

    headers: {
      "content-type": "application/json",
    },
  });

  if (response.ok) {
    Swal.fire({
      title: "Career Saved!",
      text: "Your career has been saved successfully.",
      icon: "success",
      confirmButtonColor: "#59358c",
    });

    await getSavedCareers();
  } else {
    Swal.fire({
      title: "Error!",
      text: "Unable to save career.",
      icon: "error",
      confirmButtonColor: "#59358c",
    });
  }
}

async function getSavedCareers() {
  await fetch("/api/saved-careers")
    .then((result) => result.json())
    .then((resultJson) => {
      console.log("Saved Careers", resultJson);

      const savedCareers = document.getElementById("savedCareers");
      savedCareers.innerHTML = "";

      if (!Array.isArray(resultJson)) {
        savedCareers.textContent = "Unable to retrieve saved careers.";
        return;
      }

      if (resultJson.length === 0) {
        savedCareers.textContent = "No saved careers yet.";
        return;
      }

      resultJson.forEach((job) => {
        const jobCard = document.createElement("div");
        jobCard.setAttribute("class", "job-card");

        const jobTitle = document.createElement("h3");
        jobTitle.textContent = job["title"];

        const jobCompany = document.createElement("p");
        jobCompany.textContent = "Company: " + job["company"];

        const jobLocation = document.createElement("p");
        jobLocation.textContent =
          "Location: " + (job["location"] || "Not listed");

        jobCard.appendChild(jobTitle);
        jobCard.appendChild(jobCompany);
        jobCard.appendChild(jobLocation);

        savedCareers.appendChild(jobCard);
      });
    });
}

window.onload = getSavedCareers;

let careerChart;

function displayChart(jobs) {
  const arrangements = {};

  jobs.forEach((job) => {
    const arrangement = job["work_arrangement"] || "Not listed";

    if (arrangements[arrangement]) {
      arrangements[arrangement]++;
    } else {
      arrangements[arrangement] = 1;
    }
  });

  if (careerChart) {
    careerChart.destroy();
  }

  careerChart = new Chart(document.getElementById("careerChart"), {
    type: "bar",
    data: {
      labels: Object.keys(arrangements),
      datasets: [
        {
          label: "Number of Job Listings",
          data: Object.values(arrangements),
          backgroundColor: "#59358c",
        },
      ],
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0,
          },
        },
      },
    },
  });
}
