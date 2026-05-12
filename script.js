
var materials = JSON.parse(localStorage.getItem("materials")) || [];
var chatMessages = JSON.parse(localStorage.getItem("chatMessages")) || [];


function addMaterial() {
    var course = document.getElementById("courseInput").value;
    var file = document.getElementById("fileInput").value;
    var type = "Note";
    var radios = document.getElementsByName("mType");

    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) { type = radios[i].value; }
    }

    
    var newItem = { course: course, type: type, fileName: file };
    materials.push(newItem);
    
   
    localStorage.setItem("materials", JSON.stringify(materials));
    
    showMaterials(); 
    document.getElementById("uploadForm").reset(); 
    return false;
}


function showMaterials() {
    var displayArea = document.getElementById("fileDisplayArea");
    if (displayArea == null) return;
    
    displayArea.innerHTML = ""; 

    for (var i = 0; i < materials.length; i++) {
        displayArea.innerHTML +=
            "<div class='material-box'>" +
            "<h4>" + materials[i].course + "</h4>" +
            "<p>Type: " + materials[i].type + "</p>" +
            "<p>File: " + materials[i].fileName + "</p>" +
            "</div>";
    }
}


function addChatMessage(msg, sender) {
    var box = document.getElementById("chatBox");
    if (box) {
        box.innerHTML += "<div class='chat-message'><strong>" + sender + ":</strong> " + msg + "</div>";
        
        box.scrollTop = box.scrollHeight;
    }
}


window.onload = function () {
    showMaterials(); 
    
    
    for (var i = 0; i < chatMessages.length; i++) {
        addChatMessage(chatMessages[i], "You");
    }

    var chatForm = document.getElementById("chatForm");
    if (chatForm != null) {
        chatForm.onsubmit = function () {
            var input = document.getElementById("chatInput");
            if (input.value != "") {
                chatMessages.push(input.value);
                localStorage.setItem("chatMessages", JSON.stringify(chatMessages));
                addChatMessage(input.value, "You");
                input.value = "";
            }
            return false;
        };
    }
    
    var uploadForm = document.getElementById("uploadForm");
    if (uploadForm != null) { uploadForm.onsubmit = addMaterial; }

    var searchBtn = document.getElementById("searchBtn");
    if (searchBtn != null) { searchBtn.onclick = searchMaterial; }
};


function searchMaterial() {
    var query = document.getElementById("searchInput").value.toLowerCase();
    var displayArea = document.getElementById("searchResults");
    if (!displayArea) return;

    displayArea.innerHTML = "<h3>Search Results</h3>";
    var found = false;

    for (var i = 0; i < materials.length; i++) {
        if (materials[i].course.toLowerCase().indexOf(query) != -1) {
            displayArea.innerHTML += "<div class='material-box'><h4>" + materials[i].course + "</h4></div>";
            found = true;
        }
    }
    if (!found) { displayArea.innerHTML += "<p>No result found</p>"; }

}
function searchMaterial() {
    
    var searchInput = document.getElementById("searchInput");
    var query = searchInput.value.toLowerCase();
    
    
    var displayArea = document.getElementById("searchResults");
    if (displayArea == null) return;

    
    displayArea.innerHTML = "<h3>Search Results</h3>";
    var found = false;

    
    for (var i = 0; i < materials.length; i++) {
        
        if (materials[i].course.toLowerCase().indexOf(query) != -1) {
            displayArea.innerHTML +=
                "<div class='material-box'>" +
                "<h4>" + materials[i].course + "</h4>" +
                "<p>Type: " + materials[i].type + "</p>" +
                "<p>File: " + materials[i].fileName + "</p>" +
                "</div>";[cite, 5, 6]
            found = true;
        }
    }

    
    if (!found) {
        displayArea.innerHTML += "<p style='color: white;'>No matching materials found.</p>";
    }
}