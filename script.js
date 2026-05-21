// LOAD HTML FILES

fetch("nav.html")
.then(response => response.text())
.then(data => {
    document.getElementById("nav-placeholder").innerHTML = data;
});

fetch("body.html")
.then(response => response.text())
.then(data => {
    document.getElementById("body-placeholder").innerHTML = data;
});

fetch("footer.html")
.then(response => response.text())
.then(data => {
    document.getElementById("footer-placeholder").innerHTML = data;
});


// BUTTON ALERT

function showAlert(){
    alert("Welcome to Karen Gail's Portfolio!");
}