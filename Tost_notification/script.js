function showToast(message, type) {
    const toast = document.getElementById("toast");
  
    // Clear existing classes
    toast.className = '';
    
    // Set new message and type
    toast.textContent = message;
    toast.classList.add('show', type);
  
    // Remove toast after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show', type);
    }, 3000);
  }
  