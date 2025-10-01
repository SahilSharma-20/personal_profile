sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function(Controller) {
  "use strict";

  return Controller.extend("prf.rp.profilereport.controller.Main", {

    // ===== Convert Image to Base64 for pdfMake =====
    // _toDataURL: function(url, callback) {
    //   var xhr = new XMLHttpRequest();
    //   xhr.onload = function() {
    //     var reader = new FileReader();
    //     reader.onloadend = function() {
    //       callback(reader.result);
    //     };
    //     reader.readAsDataURL(xhr.response);
    //   };
    //   xhr.open('GET', url);
    //   xhr.responseType = 'blob';
    //   xhr.send();
    // },

    // onDownloadPDF: function () {
    //   var that = this;

    //   this._toDataURL("images/nmdc_logo.png", function (base64Logo) {

    //     // ===== Personal Particulars =====
    //     function buildParticulars() {
    //       function makeRow(label, valueId) {
    //         var value = "";
    //         var ctrl = that.byId(valueId);
    //         if (ctrl && ctrl.getText) {
    //           value = ctrl.getText();
    //         }
    //         return [
    //           { text: label, bold: true },
    //           { text: value }
    //         ];
    //       }

    //       var leftCol = [
    //         ["Name:", "txtName"],
    //         ["SAP ID:", "txtSapId"],
    //         ["Designation:", "txtDesignation"],
    //         ["Date of Joining NMDC:", "txtDoj"],
    //         ["Total Service in NMDC:", "txtService"],
    //         ["Present Grade:", "txtGrade"],
    //         ["Date of Present Grade:", "txtGradeDate"],
    //         ["Father's Name:", "txtFather"],
    //         ["Residence Address:", "txtAddress"],
    //         ["(a) Present:", "txtAddressPresent"],
    //         ["(b) Permanent:", "txtAddressPermanent"],
    //         ["Aadhar No.:", "txtAadhar"]
    //       ].map(function(p) { return makeRow(p[0], p[1]); });

    //       var rightCol = [
    //         ["Date of Birth:", "txtDob"],
    //         ["Age:", "txtAge"],
    //         ["Date of Retirement:", "txtDor"],
    //         ["Place of Posting:", "txtPosting"],
    //         ["Posting wef:", "txtPostingWef"],
    //         ["Department:", "txtDept"],
    //         ["Employee Group:", "txtGroup"],
    //         ["Category:", "txtCategory"],
    //         ["PWD Status:", "txtPwd"],
    //         ["Marital Status:", "txtMarital"],
    //         ["Identification Marks:", "txtMarks"]
    //       ].map(function(p) { return makeRow(p[0], p[1]); });

    //       return {
    //         columns: [
    //           { width: "50%", table: { widths: ["40%", "60%"], body: leftCol }, layout: "noBorders" },
    //           { width: "50%", table: { widths: ["40%", "60%"], body: rightCol }, layout: "noBorders" }
    //         ],
    //         margin: [0, 5, 0, 15]
    //       };
    //     }

    //     // ===== Helper: Export SAPUI5 Tables =====
    //     function exportTable(oTable) {
    //       if (!oTable) return {};

    //       var aCols = oTable.getColumns().map(function(col) {
    //         return { text: col.getHeader().getText(), bold: true, fontSize: 10 };
    //       });

    //       var aData = oTable.getItems().map(function(item) {
    //         return item.getCells().map(function(cell) {
    //           return { text: cell.getText(), fontSize: 9, margin: [2, 2, 2, 2] };
    //         });
    //       });

    //       // Define column widths based on UI5 grid
    //       var widths = aCols.map(function(col, i) {
    //         var headerText = col.text.toLowerCase();

    //         if (["from","to","age"].includes(headerText)) return "10%";
    //         if (["govt. department/undertaking","designation","post held","institute/university","location","nominee name"].includes(headerText)) return "auto";
    //         return "*";
    //       });

    //       return {
    //         table: {
    //           headerRows: 1,
    //           widths: widths,
    //           body: [aCols].concat(aData)
    //         },
    //         layout: "lightHorizontalLines",
    //         margin: [0,5,0,15],
    //         fontSize: 9
    //       };
    //     }

    //     // ===== Build PDF Content =====
    //     var content = [];

    //     // Header: logo only
    //     content.push({
    //       alignment: "center",
    //       stack: [
    //         { image: "nmdcLogo", width: 80, margin: [0,0,0,10] },
    //         { text: "Personal Profile Report", style: "header", alignment: "center" }
    //       ],
    //       margin: [0,0,0,20]
    //     });

    //     // Personal Particulars
    //     content.push({ text: "Personal Particulars", style: "subheader" });
    //     content.push(buildParticulars());

    //     // Tables: Education, Experience, Family, etc.
    //     var tables = [
    //       { id: "tblEducation", title: "Education / Qualifications Details" },
    //       { id: "tblGovtExp", title: "Govt./PSU Experience before Joining NMDC" },
    //       { id: "tblNmdcGrade", title: "Experience in NMDC Ltd - Grade Details" },
    //       { id: "tblNmdcLocation", title: "Experience in NMDC - Location Details" },
    //       { id: "tblFamily", title: "Family Members / Dependents" },
    //       { id: "tblFamilyRetention", title: "Details of Family Retention" },
    //       { id: "tblNominations", title: "Nominations Details" },
    //       { id: "tblPunishment", title: "Punishment Details" }
    //     ];

    //     tables.forEach(function(tbl) {
    //       var oTable = that.byId(tbl.id);
    //       if (oTable && oTable.getItems().length > 0) {
    //         content.push({ text: tbl.title, style: "subheader" });
    //         content.push(exportTable(oTable));
    //       }
    //     });

    //     // Disclosure
    //     var disclosure = that.byId("txtDisclosure") ? that.byId("txtDisclosure").getText() : "";
    //     if (disclosure) {
    //       content.push({
    //         text: disclosure,
    //         italics: true,
    //         alignment: "center",
    //         margin: [0,10,0,0],
    //         fontSize: 9
    //       });
    //     }

    //     // ===== PDF Definition =====
    //     var docDefinition = {
    //       content: content,
    //       styles: {
    //         header: { fontSize: 16, bold: true, margin: [0,5,0,10] },
    //         subheader: { 
    //           fontSize: 13,
    //           bold: true,
    //           margin: [0,5,0,5],
    //           color: "#0B4C8C",
    //           fillColor: "#E0E0E0", // light grey background
    //           alignment: "left",
    //           margin: [0,5,0,5],
    //           padding: [5,5,5,5]   // inner padding for better visibility
    //         }
    //       },
    //       images: { nmdcLogo: base64Logo },
    //       pageSize: "A4",
    //       pageMargins: [40, 40, 40, 40]
    //     };

    //     pdfMake.createPdf(docDefinition).download("ProfileReport.pdf");
    //   });
    // }

    onDownloadPDF: function (){
        window.print();
    }


  });
});
