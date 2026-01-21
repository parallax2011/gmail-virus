function emailer() {
  var victim = ''; //use commas for multiple victims
  var sbj = 'text'; 
  var msg = 'text';

  var limit = 3;

  for (let i = 0; i < limit; i++) {
    GmailApp.sendEmail(victim, sbj, msg);
  }
}
