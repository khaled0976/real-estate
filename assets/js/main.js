let mobile_bar_icon = document.getElementById("mobile-bar-icon");
let aside = document.getElementById("aside");
mobile_bar_icon.addEventListener('click', function () {
    if (aside.style.right === '0px') {
        aside.style.right = "-250px";
    }
    else {
        aside.style.right = "0px";
    }
})
// for (let i = 1; i <= 6; i=i+1) {
// let bookmark_icon = document.getElementById('bookmark${i}');
// bookmark_icon.addEventListener('click',function(){
//     if(this.style.color === 'gold'){
//         this.style.color="#777474";
//     }
//     else{
//         this.style.color="gold";
//     }
// });

// }
function toggleBookmarkColor(elementId) {
    let icon = document.getElementById(elementId);
    icon.addEventListener('click', function () {
        this.style.color = this.style.color === 'gold' ? "#777474" : "gold";
    });
}

// استخدام الدالة
["bookmark1", "bookmark2", "bookmark3", "bookmark4","bookmark5","bookmark6"].forEach(id => toggleBookmarkColor(id));
 // This is an example script, please modify as needed
  const rangeInput = document.getElementById('range4');
  const rangeOutput = document.getElementById('rangeValue');

  // Set initial value
  rangeOutput.textContent = rangeInput.value;

  rangeInput.addEventListener('input', function() {
    rangeOutput.textContent = this.value;
  });