/**
 * ============================================================================
 * GOOGLE APPS SCRIPT - CINANGKA GAME SHOW BACKEND (Code.gs)
 * ============================================================================
 * Aplikasi Game Show Interaktif HUT Kemerdekaan RI ke-81
 * Kp. Cinangka RT 004 RW 007 Desa Wargaluyu
 * 
 * CARA DEPLOY:
 * 1. Buka Google Sheets baru.
 * 2. Klik menu Extension -> Apps Script.
 * 3. Hapus kode bawaan, lalu paste kode ini seluruhnya ke Code.gs.
 * 4. Klik "Deploy" -> "New deployment".
 * 5. Pilih Type: "Web App".
 * 6. Execute as: "Me".
 * 7. Who has access: "Anyone" (Siapa saja).
 * 8. Klik "Deploy" & Berikan Izin Akses (Authorize).
 * 9. Salin URL Web App yang didapatkan dan masukkan ke menu Pengaturan di Aplikasi.
 * ============================================================================
 */

function doGet(e) {
  try {
    var action = e.parameter.action || 'getAppData';
    var sheet = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'getAppData') {
      var teamsData = getSheetData(sheet, 'PESERTA');
      var gambarData = getSheetData(sheet, 'SOAL_GAMBAR');
      var laguData = getSheetData(sheet, 'SOAL_LAGU');
      var memoryData = getSheetData(sheet, 'MEMORY');
      var stateData = getSheetData(sheet, 'STATE');

      return responseJSON({
        success: true,
        data: {
          teams: teamsData,
          gambarQuestions: gambarData,
          laguQuestions: laguData,
          memoryLevels: memoryData,
          state: stateData.length > 0 ? stateData[0] : null
        }
      });
    }

    if (action === 'getScoreboard') {
      var teamsData = getSheetData(sheet, 'PESERTA');
      return responseJSON({
        success: true,
        teams: teamsData
      });
    }

    return responseJSON({ success: true, message: 'Cinangka Game Show API Online' });
  } catch (err) {
    return responseJSON({ success: false, error: err.toString() });
  }
}

function doPost(e) {
  try {
    var contents = e.postData ? e.postData.contents : null;
    if (!contents) {
      return responseJSON({ success: false, error: 'No payload data' });
    }

    var payload = JSON.parse(contents);
    var action = payload.action;
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'saveFullState') {
      if (payload.teams) saveSheetData(ss, 'PESERTA', payload.teams);
      if (payload.state) saveSheetData(ss, 'STATE', [payload.state]);
      if (payload.historyLog) appendSheetData(ss, 'HASIL', payload.historyLog);

      return responseJSON({ success: true, message: 'State saved successfully' });
    }

    if (action === 'updateScore') {
      var teams = payload.teams;
      saveSheetData(ss, 'PESERTA', teams);

      if (payload.historyLog) {
        appendSheetData(ss, 'HASIL', payload.historyLog);
      }

      return responseJSON({ success: true, message: 'Scores updated successfully' });
    }

    if (action === 'resetGame') {
      // Reset teams scores
      var sheetPeserta = ss.getSheetByName('PESERTA');
      if (sheetPeserta) {
        var lastRow = sheetPeserta.getLastRow();
        if (lastRow > 1) {
          sheetPeserta.getRange(2, 4, lastRow - 1, 1).setValue(0);
        }
      }
      return responseJSON({ success: true, message: 'Game scores reset successfully' });
    }

    return responseJSON({ success: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return responseJSON({ success: false, error: err.toString() });
  }
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function getSheetData(ss, sheetName) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    createDefaultSheet(ss, sheetName);
    sheet = ss.getSheetByName(sheetName);
  }

  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];

  var headers = data[0];
  var rows = [];

  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      var key = headers[j].toString().trim();
      obj[key] = data[i][j];
    }
    rows.push(obj);
  }
  return rows;
}

function saveSheetData(ss, sheetName, dataArray) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    createDefaultSheet(ss, sheetName);
    sheet = ss.getSheetByName(sheetName);
  }

  if (!dataArray || dataArray.length === 0) return;

  sheet.clear();
  var headers = Object.keys(dataArray[0]);
  sheet.appendRow(headers);

  dataArray.forEach(function(item) {
    var row = [];
    headers.forEach(function(h) {
      var val = item[h];
      if (typeof val === 'object') val = JSON.stringify(val);
      row.push(val);
    });
    sheet.appendRow(row);
  });
}

function appendSheetData(ss, sheetName, item) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    createDefaultSheet(ss, sheetName);
    sheet = ss.getSheetByName(sheetName);
  }

  if (!item) return;

  var headers = [];
  if (sheet.getLastRow() === 0) {
    headers = Object.keys(item);
    sheet.appendRow(headers);
  } else {
    headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  }

  var row = [];
  headers.forEach(function(h) {
    var val = item[h];
    if (typeof val === 'object') val = JSON.stringify(val);
    row.push(val);
  });
  sheet.appendRow(row);
}

function createDefaultSheet(ss, sheetName) {
  var sheet = ss.insertSheet(sheetName);
  if (sheetName === 'PESERTA') {
    sheet.appendRow(['id', 'name', 'color', 'score']);
    sheet.appendRow(['red', 'TIM MERAH', '#ef4444', 0]);
    sheet.appendRow(['blue', 'TIM BIRU', '#3b82f6', 0]);
    sheet.appendRow(['green', 'TIM HIJAU', '#22c55e', 0]);
    sheet.appendRow(['yellow', 'TIM KUNING', '#eab308', 0]);
  } else if (sheetName === 'HASIL') {
    sheet.appendRow(['waktu', 'ronde', 'nomorSoal', 'tim', 'poin', 'totalSkor']);
  } else if (sheetName === 'STATE') {
    sheet.appendRow(['currentRound', 'lastUpdated']);
    sheet.appendRow(['WELCOME', new Date().getTime()]);
  }
}

function responseJSON(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
