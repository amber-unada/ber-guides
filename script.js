const guideName = "Amber's Bizarre Adventures";
const currentYear = 2026;
const copyRightText = `© ${currentYear} ${guideName}. All rights reserved.`;
const ratings = [3.5, 4.8, 4.9, 5.0];
const totalRatings = ratings.length;
const averageRating = totalRatings > 0 ? (ratings.reduce((sum, rating) => sum + rating, 0) / totalRatings).toFixed(1) : "0";
const rating = 4.5;
const maxPriceLimit = 500;
const isCurrentlyOpen = true;
const isCloseBy = true;
const distanceStatus = isCloseBy ? "Walking distance" : "Better to commute";


let visitCount = 0;
let ratingLabel = "";

if (rating >= 4) {
  ratingLabel = "Highly recommended";
} else if (rating >= 2.5 && rating <= 3.9) {
  ratingLabel = "Worth a visit";
} else {
  ratingLabel = "Only if you're nearby";
}

const ratingEl = document.getElementById("rating-label");
if (ratingEl) {
  ratingEl.textContent = ratingLabel;
}

const isAffordable = maxPriceLimit <= 500;
const budgetStatus = (isAffordable && isCurrentlyOpen === true) 
  ? "Good option right now" 
  : "Maybe another time";

const budgetEl = document.getElementById("budget-status");
if (budgetEl) {
  budgetEl.textContent = budgetStatus;
}

const distanceEl = document.getElementById("distance-status");
if (distanceEl) {
  distanceEl.textContent = distanceStatus;
}

document.getElementById("guideName").textContent = guideName;
document.getElementById("copyRight").textContent = copyRightText;
document.getElementById("total-spots").textContent = visitCount;
document.getElementById("avg-rating").textContent = averageRating;

console.log("Guide Name:", guideName);
console.log("Current Year:", currentYear);
console.log("Visit Count:", visitCount);
console.log("Rating Label:", ratingLabel);
console.log("Budget Status:", budgetStatus);
console.log("Distance Status:", distanceStatus);
