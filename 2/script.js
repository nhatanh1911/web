// 1. FOLLOW BUTTON (alert)
const followBtn = document.getElementById("followBtn");
followBtn.addEventListener("click", function () {
    alert("Cảm ơn bạn đã theo dõi!");
});
// 2. CHUYỂN TRANG (location.href)
const facebookBtn = document.getElementById("facebookBtn");
const githubBtn = document.getElementById("githubBtn");
const zaloBtn = document.getElementById("zaloBtn");

facebookBtn.addEventListener("click", function () {
    location.href = "https://facebook.com";
});

githubBtn.addEventListener("click", function () {
    location.href = "https://github.com";
});

zaloBtn.addEventListener("click", function () {
    alert("Đây là nút Zalo.");
});
// 3. value + innerHTML
const changeTitleBtn = document.getElementById("changeTitleBtn");
changeTitleBtn.addEventListener("click", function () {
    const input = document.getElementById("username");
    const title = document.getElementById("title");
    title.innerHTML = input.value;
});
// 4. FORM SUBMIT
const form = document.getElementById("loginForm");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    alert(
        "Đăng nhập thành công!\n\n" +
        "Tên: " + name +
        "\nEmail: " + email
    );
});
// 5. JSON
const jsonBtn = document.getElementById("jsonBtn");
jsonBtn.addEventListener("click", function () {
    const student = {
        name: "Nguyễn Nhật Anh",
        age: 20,
        major: "CNTT"
    };
    console.log(student);
    const json = JSON.stringify(student);
    console.log(json);
    const object = JSON.parse(json);
    console.log(object);
    document.getElementById("jsonResult").innerHTML = json;
});
// 6. Promise
const promiseBtn = document.getElementById("promiseBtn");
promiseBtn.addEventListener("click", function () {
    const promise = new Promise(function (resolve, reject) {
        let success = true;
        if (success) {
            resolve("Promise thành công!");
        }else {
            reject("Promise thất bại!");
        }
    });
    promise
        .then(function (data) {
            alert(data);
        })
        .catch(function (error) {
            alert(error);
        });
});
// 7. Fetch GET
const getBtn = document.getElementById("getBtn");
getBtn.addEventListener("click", function () {
    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            console.log(data);
            document.getElementById("fetchResult").innerHTML =
                JSON.stringify(data, null, 4);
        });
});
// 8. Fetch POST
const postBtn = document.getElementById("postBtn");
postBtn.addEventListener("click", function () {
    fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: "Nhật Anh",
            age: 20
        })
    })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            console.log(data);
            document.getElementById("fetchResult").innerHTML = JSON.stringify(data, null, 4);
        });
});
// 9. Fetch PUT
const putBtn = document.getElementById("putBtn");
putBtn.addEventListener("click", function () {
    fetch("https://jsonplaceholder.typicode.com/users/1", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: 1,
            name: "Nguyễn Nhật Anh"
        })
    })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            console.log(data);
            document.getElementById("fetchResult").innerHTML =
                JSON.stringify(data, null, 4);
        });
});
// 10. Fetch DELETE
const deleteBtn = document.getElementById("deleteBtn");
deleteBtn.addEventListener("click", function () {
    fetch("https://jsonplaceholder.typicode.com/users/1", {
        method: "DELETE"
    })
        .then(function () {
            document.getElementById("fetchResult").innerHTML =
                "Đã gửi yêu cầu DELETE.";
        });
});
// 11. Async / Await
async function loadUser() {
    const response =
        await fetch("https://jsonplaceholder.typicode.com/users/2");
    const data = await response.json();
    console.log(data);
}
// Gọi hàm
loadUser();
// 12. Reload
const reloadBtn = document.getElementById("reloadBtn");
reloadBtn.addEventListener("click", function () {
    location.reload();
});
// 13. Hostname
const hostnameBtn = document.getElementById("hostnameBtn");
hostnameBtn.addEventListener("click", function () {
    console.log(location.hostname);
});
// 14. Confirm
const confirmBtn = document.getElementById("confirmBtn");
confirmBtn.addEventListener("click", function () {
    const answer = confirm("Bạn có thích JavaScript không?");
    console.log(answer);
});
// 15. querySelector
const profile = document.querySelector(".profile");
profile.addEventListener("click", function () {
    profile.style.background = "lightblue";
});
// 16. querySelectorAll
const buttons = document.querySelectorAll("button");
buttons.forEach(function (button) {
    button.addEventListener("dblclick", function () {
        button.style.background = "green";
        button.style.color = "white";
    });
});