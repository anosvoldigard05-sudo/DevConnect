let currentUser = null;

function getUsers() {
  return JSON.parse(localStorage.getItem("devUsers") || "[]");
}

function getData(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function showAuth(type) {
  closeDashboard();

  document.getElementById("authModal").style.display = "flex";

  const register = type === "register";

  document.getElementById("authTitle").textContent =
    register ? "Create Your Account" : "Welcome Back";

  document.getElementById("authDescription").textContent =
    register ? "Join the DevConnect community." : "Login to your account.";

  document.getElementById("authName").style.display =
    register ? "block" : "none";

  document.getElementById("authName").required = register;

  document.getElementById("authSubmit").textContent =
    register ? "Create Account" : "Login";

  document.getElementById("authSwitch").innerHTML = register
    ? 'Already registered? <a href="#" onclick="showAuth(\'login\')">Login</a>'
    : 'New here? <a href="#" onclick="showAuth(\'register\')">Register</a>';

  document.getElementById("authForm").dataset.mode = type;
  document.getElementById("authStatus").textContent = "";
}

function closeAuth() {
  document.getElementById("authModal").style.display = "none";
}

document.getElementById("authForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const mode = this.dataset.mode;
  const name = document.getElementById("authName").value.trim();
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;

  let users = getUsers();

  if (mode === "register") {
    if (users.some(user => user.email === email)) {
      document.getElementById("authStatus").textContent =
        "This email is already registered.";
      return;
    }

    users.push({
      name,
      email,
      password
    });

    saveData("devUsers", users);

    document.getElementById("authStatus").textContent =
      "Account created! You can now log in.";

    document.getElementById("authPassword").value = "";
    showAuth("login");
    return;
  }

  const user = users.find(user =>
    user.email === email && user.password === password
  );

  if (!user) {
    document.getElementById("authStatus").textContent =
      "Incorrect email or password.";
    return;
  }

  currentUser = user;
  closeAuth();
  openDashboard();
});

function openDashboard() {
  document.getElementById("dashboardModal").style.display = "flex";

  document.getElementById("welcomeUser").textContent =
    "Welcome, " + currentUser.name + "!";
}

function closeDashboard() {
  document.getElementById("dashboardModal").style.display = "none";
}

function logout() {
  currentUser = null;
  closeDashboard();
}

function likeProject(button) {
  const count = button.querySelector("span");
  const liked = button.dataset.liked === "true";

  let likes = Number(count.textContent);

  likes += liked ? -1 : 1;

  count.textContent = likes;
  button.dataset.liked = String(!liked);
  button.firstChild.textContent = liked ? "♡ " : "♥ ";
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const form = new FormData(this);

  const messages = getData("devMessages");

  messages.push({
    name: form.get("name"),
    email: form.get("email"),
    message: form.get("message"),
    date: new Date().toISOString()
  });

  saveData("devMessages", messages);

  document.getElementById("contactStatus").textContent =
    "Your message has been saved in this browser demo!";

  this.reset();
});

document.getElementById("projectForm").addEventListener("submit", function(e) {
  e.preventDefault();

  if (!currentUser) return;

  const form = new FormData(this);
  const projects = getData("devProjects");

  projects.push({
    client: currentUser.email,
    project: form.get("project"),
    details: form.get("details"),
    date: new Date().toISOString()
  });

  saveData("devProjects", projects);

  document.getElementById("dashboardStatus").textContent =
    "Your project request has been saved!";

  this.reset();
});

document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();

  if (!currentUser) return;

  const form = new FormData(this);
  const messages = getData("devMessages");

  messages.push({
    name: currentUser.name,
    email: currentUser.email,
    message: form.get("message"),
    date: new Date().toISOString()
  });

  saveData("devMessages", messages);

  document.getElementById("dashboardStatus").textContent =
    "Your message has been saved!";

  this.reset();
});