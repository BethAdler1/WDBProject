// public/post.js
const API_BASE= "http://localhost:3001";

//visual list of posts
const postsList = document.getElementById("posts-list");
        function renderPostItem(post) {
            if (!postsList) return;
            const card = document.createElement("div");
            card.className = "post-item";

            const title = document.createElement("h4");
            title.textContent = post.Title;

            const location = document.createElement("p");
            location.textContent = `Location: ${post.Location}`;

            const desc = document.createElement("p");
            desc.textContent = post.Description || "No description provided.";

            card.append(title, location, desc);
            if (post.Photo) {
          const photo = document.createElement("p");
            photo.textContent = `Photo: ${post.Photo}`;
            card.appendChild(photo);
        }

        postsList.prepend(card);
    }

let postForm = document.getElementById("post-form");
if (postForm) {
    postForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const storedUser = JSON.parse(localStorage.getItem("loggedInUser") || "null");
        if (!storedUser || !storedUser.User_ID) {
            alert("Please log in first before creating a post.");
            window.location.href = "login.html";
            return;
        }

        const fileInput = document.getElementById("postImage");
        const photoFileName = fileInput && fileInput.files[0] ? fileInput.files[0].name : null;

        const postPayload = {
            Title: document.getElementById("postTitle").value.trim(),
            Location: document.getElementById("location").value.trim(),
            Description: document.getElementById("userText").value.trim(),
            Photo: photoFileName,
            User_ID: storedUser.User_ID
        };

        try {
            const res = await fetch(`${API_BASE}/postings/createPosting`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(postPayload)
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || "Failed to create posting");
            }
            alert(`Posting "${data.Title}" created successfully!`);
            renderPostItem(data);
            postForm.reset();
            
        } catch (err) {
            alert(err.message);
        }
            
    });
}