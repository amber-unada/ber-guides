const guideName = "Amber's Bizarre Adventures";
const currentYear = 2026;
const copyRightText = `© ${currentYear} ${guideName}. All rights reserved.`;
const ratings = [3.5, 4.8, 4.9, 5.0];
const totalRatings = ratings.length;
const averageRating = totalRatings > 0 ? (ratings.reduce((sum, rating) => sum + rating, 0) / totalRatings).toFixed(1) : "0";

let visitCount = 0;

document.getElementById("guideName").textContent = guideName;
document.getElementById("copyRight").textContent = copyRightText;
document.getElementById("total-spots").textContent = visitCount;
document.getElementById("avg-rating").textContent = averageRating;

console.log("Guide Name:", guideName);
console.log("Current Year:", currentYear);
console.log("Visit Count:", visitCount);
