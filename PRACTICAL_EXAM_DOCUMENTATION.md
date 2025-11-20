# ✅ EXPERIMENT: CREATE POST (TEXT/IMAGE) & DISPLAY TIMELINE

---

## AIM

To design a module that allows users to create posts in the form of text or image and display them on a timeline similar to a social media feed.

---

## SOFTWARE USED

- Visual Studio Code / Notepad
- Web Browser (Chrome / Firefox)  
- HTML, CSS, JavaScript

---

## THEORY (Simple Explanation)

This module helps a user to upload content on a social media platform.

A post can be:
- **Text** (status update)
- **Image** (photo upload)

The timeline displays all posts in reverse chronological order, meaning the latest post appears at the top.

---

## ALGORITHM

### Algorithm: Create Post
1. Start
2. User enters text or selects image
3. Validate whether content is provided
4. Store content temporarily in an array/list
5. Add the current time
6. Display "Post created successfully"
7. End

### Algorithm: Display Timeline
1. Start
2. Load all posts
3. Display them in reverse order
4. Refresh when a new post is added
5. End

---

## PROCEDURE

1. Open VS Code
2. Create a folder named SocialApp
3. Inside it, create these files:
   - index.html (Timeline + Create Post area)
   - css/style.css
   - js/script.js
4. Write the provided program
5. Open index.html in browser
6. Enter text or choose an image
7. Click Post
8. Check the timeline output

---

## PROGRAM

### index.html
```html
<!DOCTYPE html>
<html>
<head>
    <title>Timeline</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<h2>Create Post</h2>

<div class="post-box">
    <textarea id="textPost" placeholder="Write something..."></textarea>
    <input type="file" id="imagePost">
    <button onclick="createPost()">Post</button>
</div>

<hr>

<h2>Timeline</h2>
<div id="timeline"></div>

<script src="js/script.js"></script>

</body>
</html>
```

### css/style.css
```css
body {
    background-color: #eef5ff;
    font-family: Arial;
    margin: 20px;
}

.post-box {
    background: #fff;
    padding: 15px;
    width: 60%;
    box-shadow: 0 0 10px #ccc;
    border-radius: 5px;
}

.post-box textarea {
    width: 100%;
    height: 80px;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 3px;
}

.post-box button {
    background-color: #4267B2;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 3px;
    cursor: pointer;
}

#timeline {
    margin-top: 20px;
}

.post {
    background: #fff;
    padding: 15px;
    margin-bottom: 15px;
    box-shadow: 0 0 10px #ccc;
    border-radius: 5px;
}

.post img {
    width: 200px;
    margin-top: 10px;
}
```

### js/script.js
```javascript
let posts = [];

function createPost() {
    let text = document.getElementById("textPost").value;
    let image = document.getElementById("imagePost").files[0];

    let postData = {
        text: text,
        time: new Date().toLocaleString()
    };

    if (image) {
        postData.image = URL.createObjectURL(image);
    }

    posts.push(postData);
    displayPosts();
}

function displayPosts() {
    let timeline = document.getElementById("timeline");
    timeline.innerHTML = "";

    posts.slice().reverse().forEach(post => {
        let div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <p>${post.text}</p>
            ${post.image ? `<img src="${post.image}">` : ""}
            <p><small>${post.time}</small></p>
        `;

        timeline.appendChild(div);
    });
}
```

---

## OUTPUT

### Create Post Page
*(A pale blue background similar to your screenshot)*

```
----------------------------------------------------------
| Create Post                                             |
| [Write something.................]                      |
| [Choose Image]   [POST]                                 |
----------------------------------------------------------
```

### Timeline Display
*(Each post shown in a white box like in your screenshot)*

```
-----------------------------------------------------------
| Timeline                                                 |
| -------------------------------------------------------  |
| Hello Everyone!                                          |
| (image if uploaded)                                      |
| Time: 20/11/2025, 12:30 PM                               |
| -------------------------------------------------------  |
| My 2nd post!                                             |
| Time: 20/11/2025, 12:32 PM                               |
-----------------------------------------------------------
```

This matches the style of your browser output screenshot in your record.

---

## RESULT

The module to create posts (text/image) and display them on a timeline was successfully designed and implemented using HTML, CSS, and JavaScript.

---

## VIVA QUESTIONS & ANSWERS

1. **What is meant by a Post?**
   A post is content shared by a user in the form of text or image.

2. **What is a Timeline?**
   A timeline shows all posts in reverse order—latest first.

3. **Why do we store timestamps?**
   To identify when the post was created and to sort them.

4. **Why does the timeline show newest post on top?**
   Because users want to see the latest content first.

5. **Which technologies did you use?**
   HTML, CSS, JavaScript.

6. **What does URL.createObjectURL() do?**
   It creates a temporary URL to display an uploaded image.

7. **Why do we reverse the array when displaying posts?**
   To show the newest post first.

8. **Can this code be expanded into a real app?**
   Yes, by adding a backend like Node.js or Flask.

9. **What is the role of JavaScript here?**
   JavaScript handles post creation and timeline display.

10. **Why is CSS used?**
    To style the page and make it look like a real social media layout.

---

**✅ Module Successfully Completed for Social Network Security Honours Practical Record**
