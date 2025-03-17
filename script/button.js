
function smoothScroll(target, duration, offset = 50) {
    let targetPosition = target.getBoundingClientRect().top + window.pageYOffset- offset;
    let startPosition = window.pageYOffset;
    let distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        let timeElapsed = currentTime - startTime;
        let progress = timeElapsed / duration;
        let easedProgress = easeInOutCubic(progress);
        let scrollAmount = startPosition + (distance * easedProgress);

        window.scrollTo(0, scrollAmount);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    requestAnimationFrame(animation);
}

document.getElementById("faq-btn").addEventListener("click", function() {
    smoothScroll(document.getElementById("faq-section"), 700,100);
});



function smoothScroll(target, duration, offset = 50) {
    let targetPosition = target.getBoundingClientRect().top + window.pageYOffset- offset;
    let startPosition = window.pageYOffset;
    let distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        let timeElapsed = currentTime - startTime;
        let progress = timeElapsed / duration;
        let easedProgress = easeInOutCubic(progress);
        let scrollAmount = startPosition + (distance * easedProgress);

        window.scrollTo(0, scrollAmount);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    requestAnimationFrame(animation);
}

document.getElementById("learn-btn").addEventListener("click", function() {
    smoothScroll(document.getElementById("vocabulary-section"), 700,100);
});

  


document.getElementById('logout-btn').addEventListener('click',function(){
document.getElementById('navbar').style.display= "none";
document.getElementById('faq-section').style.display= "none";
document.getElementById('vocabulary-section').style.display= "none";
document.getElementById('banner-section').style.display= '';

})


