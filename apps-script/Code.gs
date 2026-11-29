// Google Apps Script — يستقبل الطلبات من order-bot ويضيفها كصف في الشيت
const HEADERS = ["التاريخ", "الاسم", "الموبايل", "العنوان", "الأصناف", "الإجمالي", "الدفع", "ملاحظات"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    const d = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date(),
      d.name || "",
      "'" + (d.phone || ""),   // ' عشان الصفر اللي في الأول ما يتمسحش
      d.address || "",
      d.items || "",
      d.total === "" ? "" : Number(d.total),
      d.payment || "",
      d.notes || ""
    ]);
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}
