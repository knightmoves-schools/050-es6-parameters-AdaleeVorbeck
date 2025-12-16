function calculateTotal(subtotal, shipping = 2.50) {
  return subtotal + shipping;
}

function printTopThreeHeadlines(...headlines) {
  // return the top three headlines separated by a newline
  return headlines.slice(0, 3).join('\n');
}
