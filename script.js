
var groups = [
  {
    id: 1, subject: "CSE111", topic: "Unit 3 - Loops and Arrays",
    exam: "Midterm", pace: "Medium", location: "Library 2nd Floor", cap: 5,
    members: ["Ashish", "Vinayak"],
    goals: [
      { text: "Cover Unit 3 by Thursday", done: false },
      { text: "Solve 10 array questions", done: true }
    ]
  },
  {
    id: 2, subject: "MTH165", topic: "Differential Equations",
    exam: "Final", pace: "Fast", location: "Lawn", cap: 4,
    members: ["Sarthak", "Ashish", "Riya", "Kabir"],
    goals: [{ text: "Finish previous year papers", done: false }]
  },
  {
    id: 3, subject: "PHY175", topic: "Wave Optics Basics",
    exam: "Midterm", pace: "Slow", location: "Cafeteria", cap: 6,
    members: ["Simran"],
    goals: [{ text: "Revise Unit 2 formulas", done: false }]
  }
];

var nextId = 4;                    
var myName = "";                    

var listBox   = document.getElementById("groupList");
var countText = document.getElementById("countText");
var nameInput = document.getElementById("myName");


function safe(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}


function showGroups() {
  var fSubject = document.getElementById("fSubject").value;
  var fExam    = document.getElementById("fExam").value;
  var fPace    = document.getElementById("fPace").value;

  var html = "";
  var count = 0;

  for (var i = 0; i < groups.length; i++) {
    var g = groups[i];

    if (fSubject !== "" && g.subject !== fSubject) continue;
    if (fExam !== "" && g.exam !== fExam) continue;
    if (fPace !== "" && g.pace !== fPace) continue;

    count++;
    var isFull = g.members.length >= g.cap;
    var isMember = g.members.indexOf(myName) !== -1;

    
    var btn;
    if (isMember) {
      btn = '<button onclick="leaveGroup(' + g.id + ')">Leave circle</button>';
    } else if (isFull) {
      btn = '<button disabled>Group full</button>';
    } else {
      btn = '<button onclick="joinGroup(' + g.id + ')">Join Study Circle</button>';
    }

    
    var goalsHtml = "";
    for (var j = 0; j < g.goals.length; j++) {
      var goal = g.goals[j];
      goalsHtml += '<li class="' + (goal.done ? "done" : "") + '">' +
        '<label><input type="checkbox" ' + (goal.done ? "checked" : "") +
        ' onchange="toggleGoal(' + g.id + ',' + j + ')"> ' +
        '<span>' + safe(goal.text) + '</span></label></li>';
    }

    html +=
      '<div class="card">' +
        '<h3>' + g.subject + ': ' + safe(g.topic) + '</h3>' +
        '<span class="tag ' + g.exam + '">' + g.exam + '</span>' +
        '<span class="tag">' + g.pace + ' pace</span>' +
        '<span class="tag">' + g.location + '</span>' +
        (isFull ? '<span class="tag full">Full</span>' : '') +
        '<p class="members"><b>Members (' + g.members.length + '/' + g.cap + '):</b> ' +
          safe(g.members.join(", ")) + '</p>' +
        btn +
        '<div class="goals"><b>Revision goals</b><ul>' + goalsHtml + '</ul>' +
          '<div class="goalAdd">' +
            '<input type="text" id="goalInput' + g.id + '" placeholder="Add a goal">' +
            '<button onclick="addGoal(' + g.id + ')">Add goal</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  if (count === 0) {
    html = '<p class="empty">No groups match these filters. Create one above.</p>';
  }
  listBox.innerHTML = html;
  countText.textContent = "Study groups (" + count + ")";
}


function findGroup(id) {
  for (var i = 0; i < groups.length; i++) {
    if (groups[i].id === id) return groups[i];
  }
}


function joinGroup(id) {
  if (myName === "") {
    alert("Pehle upar apna naam likho.");
    return;
  }
  var g = findGroup(id);
  if (g.members.length < g.cap && g.members.indexOf(myName) === -1) {
    g.members.push(myName);
  }
  showGroups();
}

function leaveGroup(id) {
  var g = findGroup(id);
  var pos = g.members.indexOf(myName);
  if (pos !== -1) g.members.splice(pos, 1);
  showGroups();
}


function toggleGoal(id, index) {
  var g = findGroup(id);
  g.goals[index].done = !g.goals[index].done;
  showGroups();
}

function addGoal(id) {
  var input = document.getElementById("goalInput" + id);
  var text = input.value.trim();
  if (text === "") return;
  findGroup(id).goals.push({ text: text, done: false });
  showGroups();
}


document.getElementById("createBtn").onclick = function () {
  var topic = document.getElementById("nTopic").value.trim();
  var cap = Number(document.getElementById("nCap").value);
  var msg = document.getElementById("formMsg");

  if (myName === "") { msg.textContent = "Pehle upar apna naam likho."; return; }
  if (topic === "")  { msg.textContent = "Study topic likho."; return; }
  if (cap < 2)       { msg.textContent = "Max members kam se kam 2 hone chahiye."; return; }

  groups.unshift({                    
    id: nextId++,
    subject: document.getElementById("nSubject").value,
    topic: topic,
    exam: document.getElementById("nExam").value,
    pace: document.getElementById("nPace").value,
    location: document.getElementById("nLocation").value,
    cap: cap,
    members: [myName],               
    goals: []
  });

  msg.textContent = "";
  document.getElementById("nTopic").value = "";
  showGroups();
};


nameInput.oninput = function () {
  myName = nameInput.value.trim();
  showGroups();
};
document.getElementById("fSubject").onchange = showGroups;
document.getElementById("fExam").onchange = showGroups;
document.getElementById("fPace").onchange = showGroups;


showGroups();
