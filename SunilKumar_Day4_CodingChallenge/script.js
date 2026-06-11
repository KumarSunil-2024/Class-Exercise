let user = {
  username: "wipro",
  password: "1234",
};
function login() {
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;
  if (u === user.username && p === user.password) {
    window.location.href = "welcome.html";
  } else {
    alert("Invalid user");
  }
}
function goToActivity() {
  window.location.href = "activity.html";
}
let activities = [
  { id: 1, activity: "Learn variables", subject: "JavaScript" },
  { id: 2, activity: "OOP basics", subject: "Java" },
  { id: 3, activity: "Loops practice", subject: "Python" },
  { id: 4, activity: "Build components", subject: "React" },
  { id: 5, activity: "Functions practice", subject: "JavaScript" },

  { id: 6, activity: "Arrays and objects", subject: "JavaScript" },
  { id: 7, activity: "DOM manipulation", subject: "JavaScript" },

  { id: 8, activity: "Inheritance concept", subject: "Java" },
  { id: 9, activity: "Exception handling", subject: "Java" },

  { id: 10, activity: "List and dictionary", subject: "Python" },
  { id: 11, activity: "File handling", subject: "Python" },

  { id: 12, activity: "React hooks", subject: "React" },
  { id: 13, activity: "State management", subject: "React" },
];
function show(sub) {
  let list = document.getElementById("list");
  list.innerHTML = "";

  for (let i = 0; i < activities.length; i++) {
    if (activities[i].subject == sub) {
      list.innerHTML += "<li>" + activities[i].activity + "</li>";
    }
  }
}
