 console.log("js connected")
 var cardBg;
function deletePost(index) {
  // var card = event.target.parentNode.parentNode;
  // card.remove();
  var allposts = JSON.parse(localStorage.getItem("posts"));
  allposts.splice(index, 1);
  localStorage.setItem("posts", JSON.stringify(allposts));
  renderPost();
}
function editPost(index) { var allposts = JSON.parse(localStorage.getItem("posts"));
  document.getElementById("title").value = allposts[index].title
  document.getElementById("description").value = allposts[index].description
  allposts.splice(index,1)
  localStorage.setItem("posts",JSON.stringify(allposts))
  renderPost()
}


  function renderPost() {
  var title = document.getElementById("title");
  var description = document.getElementById("description");
  var posts = document.getElementById("posts");
  var allposts = JSON.parse(localStorage.getItem("posts"));
  console.log(allposts);
  posts.innerHTML = "";
  for (var i = allposts.length - 1; i >= 0; i--) {
    //[a,b,c,d]
    console.log(allposts[i]);

    posts.innerHTML += `
     <div class="card mb-2" style="height: 200px; width: 500px; margin-left:300px ; border:1px solid black;">
              <div class="card-header">New Post</div>
              <div style="background-image:url(${allposts[i].img}) ; height:130px" class="card-body">
                <figure>
                  <blockquote class="blockquote">
                    <p style="padding:0px;margin:0px">${allposts[i].title}</p></blockquote>
                  <figcaption class="blockquote-footer">${allposts[i].description}</figcaption>

                </figure>
              </div>
              <div class="ms-auto m-2" style="margin-top:0px ; display:inline ">
              <button style=" width: 100px;height: 40px; ;; font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif; display: inline;" onclick="editPost(${i})" class="btn btn-success" >Edit</button>
              <button style=" width: 100px;height: 40px; ; font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;display: inline" onclick="deletePost(${i})" class="btn btn-danger ">Delete</button>
              </div>
            </div>
    `;
  }
}
renderPost();
function post() {
  var title = document.getElementById("title");
  var description = document.getElementById("description");
  console.log(title.value, description.value);
  var posts = document.getElementById("posts");
  if (title.value.trim() && description.value.trim()) {
    var allposts = JSON.parse(localStorage.getItem("posts")) || [];
    // if(localStorage.getItem("posts")){
    //   var allposts = JSON.parse(localStorage.getItem("posts"))
    // }else{
    //   var allposts = []
    // }
    var postObj = {
      title: title.value.replace(/^\s+|\s+$/g, ''),
      description: description.value.replace(/^\s+|\s+$/g, ''),
      img: cardBg,
    };
    allposts.push(postObj);
    localStorage.setItem("posts", JSON.stringify(allposts));
    renderPost();
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Title & description can't be empty!",
    });
  }
  title.value = "";
  description.value = "";
}
function selectImg(event,src) {
  cardBg = src;
  console.log(src, event.target.classList);
  // event.target.className += " selectedImg"
  var bgImg = document.getElementsByClassName("bgImg");
  for (var i = 0; i < bgImg.length; i++) {
    console.log(bgImg[i].className);
    bgImg[i].className = "bgImg";
  }
  event.target.classList.add("selectedImg");
}