
console.log('Hello World!');

const name = "Liam Milinazzo";

let hasDownloadedResume = false;

function showGreeting(userName) {
  const hour = new Date().getHours(); 
  let timeGreeting;

  if (hour < 12) {
    timeGreeting = "Good Morning";
  } else if (hour < 18) {
    timeGreeting = "Good Afternoon";
  } else {
    timeGreeting = "Good Evening";
  }

  return `${timeGreeting}, my name is ${userName}! Welcome to my portfolio!`;
}


document.addEventListener("DOMContentLoaded", function () {
  const greetingContainer = document.getElementById("greeting-container");
  greetingContainer.innerHTML = `<h2 class="h4 text-success">${showGreeting(name)}</h2>`;
});



const downloadBtn = document.querySelector('a[download]');

downloadBtn.addEventListener('click', function () {
  if (!hasDownloadedResume) {
    hasDownloadedResume = true;

    setTimeout(() => {
      alert("Your resume is downloaded successfully!");
    }, 2000);
  }
});


function daysUntilDeadline(deadline) {
  const currentDate = new Date(); 
  const deadlineDate = new Date(deadline); 
  const differenceInTime = deadlineDate.getTime() - currentDate.getTime();
  const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));
  return differenceInDays; 
}

const projectDeadline = "2025-12-31";
const daysLeft = daysUntilDeadline(projectDeadline);

console.log(`Days until project deadline (${projectDeadline}): ${daysLeft} days`);

document.addEventListener("DOMContentLoaded", function () {
  const projectSection = document.querySelector("#projects");
  const deadlineInfo = document.createElement("p");
  deadlineInfo.classList.add("text-muted", "mt-3");
  deadlineInfo.textContent = `Ongoing project deadline: ${projectDeadline} (${daysLeft} days remaining)`;
  projectSection.appendChild(deadlineInfo);
});
