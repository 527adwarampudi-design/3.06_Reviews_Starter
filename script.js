// =============================================================
// 3.06 Reviews: Maple Street Bakery (STARTER)
// We build this together. Type each step as we go.
// =============================================================

const API = "https://script.google.com/macros/s/AKfycbwG1t2rTj8ncjPzf8c00CkKgTO3KyTyVrb9394HzDOqywErIODEQCKR2ha8E6gz3XCW/exec";

const form = document.getElementById("review-form");
const submitButton = document.getElementById("submit-button");
const message = document.getElementById("message");
const reviewsBox = document.getElementById("reviews");
const summary = document.getElementById("summary");


// ---------------------------------------------------------------
// Helpers (already done for you)
// ---------------------------------------------------------------

function clean(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function stars(rating) {
  const count = Math.min(5, Math.max(0, Math.round(rating) || 0));
  return "★".repeat(count) + "☆".repeat(5 - count);
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;
}


// ---------------------------------------------------------------
// STEP 1: GET the reviews
// ---------------------------------------------------------------

async function loadReviews() {
  const response = await fetch(API);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return await response.json();
}


// ---------------------------------------------------------------
// STEP 2: show the reviews on the page
// ---------------------------------------------------------------

function showReviews(reviews) {
  if (reviews.length === 0) {
    summary.textContent = "";
    reviewsBox.innerHTML = "<p>No reviews yet, please leave us one!</p>";
    return;
  }

  let total = 0;
  reviews.forEach(function(review) {
    total = total + review.rating;
  });

  const average = (total / reviews.length).toFixed(1);
  summary.textContent = average + " out of 5 | " + reviews.length + " reviews";

  let html = "";
  reviews.forEach(function(review) {
    html += `
      <article class="review">
        <h3>${clean(review.name)}</h3>
        <span class="stars" aria-label="${review.rating} out of 5 stars">
          ${stars(review.rating)}
        </span>
        <p>${clean(review.comment)}</p>
        <p class="date">${clean(review.date)}</p>
      </article>
    `;
  });

  reviewsBox.innerHTML = html;
}

async function startReviews() {
  reviewsBox.innerHTML = "Loading Reviews...";
  try {
    const reviews = await loadReviews();
    showReviews(reviews);
  } catch(error) {
    console.log(error);
    reviewsBox.innerHTML = "<p>Sorry, we couldn't load the reviews. Please try again later.</p>";
  }
}

// ---------------------------------------------------------------
// STEP 3: POST one new review
//   async function sendReview(review)
// ---------------------------------------------------------------


// ---------------------------------------------------------------
// STEP 4: the form: check it, send it, then GET the list again
//   async function postReview(event)
// ---------------------------------------------------------------


// ---------------------------------------------------------------
// Start it up (uncomment as we finish each step)
// ---------------------------------------------------------------
 startReviews();
 form.addEventListener("submit", postReview);