// Google Apps Script — يستقبل الطلبات من order-bot ويضيفها كصف في Google Sheet
const HEADERS = ["التاريخ", "الاسم", "الموبايل", "العنوان", "الأصناف", "الإجمالي", "الدفع", "ملاحظات"];

// شغّل الدالة دي مرة واحدة من المحرر (Run): بتعمل الشيت وتطبع رابطه
function setup() {
  const ss = getSheet_().getParent();
  Logger.log("رابط الشيت: " + ss.getUrl());
}

function getSheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SHEET_ID");
  let ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create("طلبات المتجر");
    props.setProperty("SHEET_ID", ss.getId());
  }
  const sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.setRightToLeft(true);
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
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
