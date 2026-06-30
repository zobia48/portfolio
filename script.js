document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Form ko real mein submit hone se rokta hai tanke page refresh na ho

    // Inputs ki values target kar sakte hain agar zaroorat ho
    alert('Thank you! Your message has been sent successfully. (This is a demo)');
    
    // Form ko empty karne ke liye
    this.reset();
});
