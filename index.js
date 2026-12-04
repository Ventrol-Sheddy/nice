let selectedJobData = {};
let generatedCode = "";

function openForm(jobTitle, jobPay) {
    selectedJobData.title = jobTitle;
    selectedJobData.pay = jobPay;
    
    document.getElementById('jobTitleDisplay').innerText = "Job: " + jobTitle;
    document.getElementById('jobPayDisplay').innerText = "Estimated Pay: " + jobPay;
    
    document.getElementById('applicationModal').classList.remove('hidden');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

function submitUserInfo(event) {
    event.preventDefault(); // Prevents page reload
    
    // Switch between pop-ups
    closeModal('applicationModal');
    
    document.getElementById('assignedJob').innerText = selectedJobData.title;
    document.getElementById('assignedLocation').innerText = "Global Secure Work Dashboard";
    
    document.getElementById('locationModal').classList.remove('hidden');
}

function triggerEmailVerification() {
    // Generate a mock 6-digit verification code
    generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Simulate sending an email (this alerts the user/developer)
    alert("SYSTEM ALERT: A mock Email with verification code '" + generatedCode + "' has been sent to your registered email address.");
    
    closeModal('locationModal');
    document.getElementById('emailModal').classList.remove('hidden');
}

function verifyCode(event) {
    event.preventDefault();
    const enteredCode = document.getElementById('verificationCode').value;
    
    if (enteredCode === generatedCode) {
        alert("Success! Your verification token is correct. Redirecting you to your personal working dashboard...");
        window.location.reload(); // Restarts the application process
    } else {
        alert("Invalid code. Please check your email for the correct 6-digit token and try again.");
    }
}