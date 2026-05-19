// Step 1: Save the like button element in a variable 
const likeButton = document.getElementById('like-btn');


// Step 2: Create function to add likes
const addLike = () => {
    const likeCount = document.getElementById('like-count'); //Get the Id of the element we are increasing
    let currentCount = parseInt(likeCount.textContent); //Gets text from likeCount and converts it to a number
    likeCount.textContent = currentCount + 1;
}
  
// Step 3: Create an event listener
likeButton.addEventListener('click', addLike);


// Step 4: Increase likes when image is double-clicked

// 1: Save the image in a variable 
const image = document.getElementById('post');

// 2: Add event listener
image.addEventListener('dblclick', addLike);