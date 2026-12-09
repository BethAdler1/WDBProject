//third form
let postForm = document.getElementById("post-form");
if (postForm) {
    postForm.addEventListener("submit", post(e));
}

function post(e) {
    e.preventDefault();
    let postTitle = document.getElementById("postTitle").value;
    let userText = document.getElementById("userText").value;
    let location = document.getElementById("location").value;
    let postImage = document.getElementById("postImage").files[0];
    

    const post = {
        title: postTitle,
        description: userText,
        location: location,
        photo: postImage
    }
    console.log(post)
}