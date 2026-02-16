function upgradeAccount() {
  alert("Upgrade system coming soon! Connect payment gateway here.");
}

function payWithPaystack() {
  let handler = PaystackPop.setup({
    key: 'pk_test_xxxxxxxxxxxx', // Replace with your public key
    email: prompt("Enter your email"), // You can use login email if you have one
    amount: 900 * 100, // Amount in Kobo (₦9 = 900 Kobo)
    currency: "NGN",
    ref: '' + Math.floor(Math.random() * 1000000000 + 1), // Generate random ref
    callback: function(response) {
      alert('Payment successful! Reference: ' + response.reference);
      unlockProFeatures();
    },
    onClose: function() {
      alert('Payment cancelled');
    }
  });
  handler.openIframe();
}

// Example function to unlock Pro features
function unlockProFeatures() {
  alert("Congrats! Pro features unlocked.");
  // TODO: Remove blur / enable Pro features here
}