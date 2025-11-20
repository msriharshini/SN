let posts = [];

function createPost() {
    let text = document.getElementById("textPost").value;
    let image = document.getElementById("imagePost").files[0];

    // Validate input
    if (!text.trim() && !image) {
        alert("Please enter text or select an image!");
        return;
    }

    let postData = {
        text: text || "",
        time: new Date().toLocaleString()
    };

    if (image) {
        postData.image = URL.createObjectURL(image);
    }

    posts.push(postData);
    
    // Clear the form
    document.getElementById("textPost").value = "";
    document.getElementById("imagePost").value = "";
    
    // Display posts
    displayPosts();
    
    // Show success message
    alert("Post created successfully!");
}

function displayPosts() {
    let timeline = document.getElementById("timeline");
    timeline.innerHTML = "";

    if (posts.length === 0) {
        timeline.innerHTML = "<p style='color: #666; text-align: center;'>No posts yet. Create your first post above!</p>";
        return;
    }

    // Show posts in reverse order (newest first)
    posts.slice().reverse().forEach(post => {
        let div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <p>${post.text}</p>
            ${post.image ? `<img src="${post.image}" alt="Posted image">` : ""}
            <p><small>Time: ${post.time}</small></p>
        `;

        timeline.appendChild(div);
    });
}