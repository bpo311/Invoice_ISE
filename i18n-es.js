/* ISE Invoices — Spanish UI translation layer.
   The app ships as a built bundle, so translation happens at the DOM level:
   when the language is "es", visible UI text is swapped via a dictionary and
   a MutationObserver. Generated PDFs (and the on-page preview, .preview-pane)
   always stay in English. A "Language / Idioma" card is injected into Settings. */
(function () {
  "use strict";
  var KEY = "ise.lang";
  function getLang() {
    try { return localStorage.getItem(KEY) || "en"; } catch (e) { return "en"; }
  }
  function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    location.reload();
  }

  var DICT = {
    // Navigation / common
    "Invoices": "Facturas",
    "Dashboard": "Panel",
    "Items": "Artículos",
    "Settings": "Configuración",
    "+ New Invoice": "+ Nueva factura",
    "Export CSV": "Exportar CSV",
    "Save settings": "Guardar configuración",
    // Dashboard
    "DRAFTS": "BORRADORES",
    "OPEN": "ABIERTAS",
    "PAID": "PAGADAS",
    "OVERDUE": "VENCIDAS",
    "OUTSTANDING": "PENDIENTE",
    "THIS MONTH": "ESTE MES",
    "YTD INVOICED": "FACTURADO ESTE AÑO",
    "Drafts": "Borradores",
    "Open": "Abiertas",
    "Overdue": "Vencidas",
    "Outstanding": "Pendiente",
    "This Month": "Este mes",
    "YTD Invoiced": "Facturado este año",
    // Invoice list
    "Invoice #": "Factura #",
    "Date": "Fecha",
    "Amount": "Importe",
    "Status": "Estado",
    "Draft": "Borrador",
    "Sent": "Enviada",
    "Paid": "Pagadas",
    "All statuses": "Todos los estados",
    "draft": "borrador",
    "sent": "enviada",
    "overdue": "vencida",
    "paid": "pagada",
    "void": "anulada",
    "INVOICE #": "FACTURA #",
    "CONTRACTOR": "CONTRATISTA",
    "PROJECT": "PROYECTO",
    "DATE": "FECHA",
    "AMOUNT": "IMPORTE",
    "STATUS": "ESTADO",
    "Delete": "Eliminar",
    // Invoice editor
    "Edit #": "Editar #",
    "Mark Sent": "Marcar enviada",
    "Mark Paid": "Marcar pagada",
    "Void": "Anular",
    "DRAFT": "BORRADOR",
    "SENT": "ENVIADA",
    "VOID": "ANULADA",
    "Details": "Detalles",
    "Invoice date": "Fecha de factura",
    "Contractor / Project": "Contratista / Proyecto",
    "Bill To is always Interior Surface Enterprises, LLC. The contractor is configured in Settings and applies to every invoice.":
      "El destinatario (Bill To) siempre es Interior Surface Enterprises, LLC. El contratista se configura en Configuración y se aplica a todas las facturas.",
    "Contractor (from Settings)": "Contratista (de Configuración)",
    "Not configured": "No configurado",
    "Not configured —": "No configurado —",
    "Description": "Descripción",
    "Qty": "Cant",
    "Unit": "Unidad",
    "Rate $": "Tarifa $",
    "Enter the PO # in Details; it prints in the header": "Ingrese el PO # en Detalles; se imprime en el encabezado",
    ". Email opens the share menu with the PDF attached — send to shalene@interiorsurface.com (address is copied to your clipboard).":
      ". Correo abre el menú de compartir con el PDF adjunto — envíe a shalene@interiorsurface.com (la dirección se copia a su portapapeles).",
    "enter the contractor in Settings": "ingrese el contratista en Configuración",
    "before generating a PDF.": "antes de generar un PDF.",
    "Project Name": "Nombre del proyecto",
    "Address": "Dirección",
    "Line items": "Partidas",
    "DESCRIPTION": "DESCRIPCIÓN",
    "QTY": "CANT",
    "UNIT": "UNIDAD",
    "RATE $": "TARIFA $",
    "+ Add line": "+ Agregar línea",
    "Subtotal": "Subtotal",
    "TOTAL DUE": "TOTAL A PAGAR",
    "Notes": "Notas",
    "Enter the PO # in Details; it prints in the header. Email opens the share menu with the PDF attached — send to":
      "Ingrese el PO # en Detalles; se imprime en el encabezado. Correo abre el menú de compartir con el PDF adjunto — envíe a",
    "(address is copied to your clipboard).": "(la dirección se copia a su portapapeles).",
    "Email": "Correo",
    "Download PDF": "Descargar PDF",
    // Settings
    "Bill To (fixed)": "Destinatario (fijo)",
    "Every invoice bills to": "Cada factura se emite a",
    "· 19940 W 161st St, Olathe, KS 66062 · (913) 397-8100. This is built into the app and not editable.":
      "· 19940 W 161st St, Olathe, KS 66062 · (913) 397-8100. Esto está integrado en la aplicación y no es editable.",
    "Contractor": "Contratista",
    "The contractor shown in the invoice\u2019s \u201CContractor / Project\u201D section. Applies to all new invoices; already-generated PDFs keep the contractor they were finalized with.":
      "El contratista que aparece en la sección \u201CContratista / Proyecto\u201D de la factura. Se aplica a todas las facturas nuevas; los PDF ya generados conservan el contratista con el que se finalizaron.",
    "Contractor name *": "Nombre del contratista *",
    "Phone": "Teléfono",
    "Contractor logo (optional)": "Logo del contratista (opcional)",
    "Shown in the top-left of generated invoices instead of the contractor name. PNG or JPEG; it is scaled to fit.":
      "Se muestra en la parte superior izquierda de las facturas generadas en lugar del nombre del contratista. PNG o JPEG; se escala para ajustarse.",
    "Upload logo": "Subir logo",
    "Invoicing (fixed)": "Facturación (fijo)",
    "All invoices are": "Todas las facturas son",
    "Due on Receipt": "Pago contra recibo",
    "with no tax, and the Email button always sends to": "sin impuestos, y el botón Correo siempre envía a",
    "Numbering": "Numeración",
    "Invoice digits": "Dígitos de factura",
    "Next invoice value": "Próximo número de factura",
    "Next invoice #:": "Próxima factura #:",
    "· The counter only increases and numbers are never reused. PO numbers are typed directly on each invoice (duplicates rejected at PDF time).":
      "· El contador solo aumenta y los números nunca se reutilizan. Los números de PO se escriben directamente en cada factura (duplicados rechazados al generar el PDF).",
    "The counter only increases and numbers are never reused. PO numbers are typed directly on each invoice (duplicates rejected at PDF time).":
      "El contador solo aumenta y los números nunca se reutilizan. Los números de PO se escriben directamente en cada factura (duplicados rechazados al generar el PDF).",
    "Backup & restore": "Copia de seguridad y restauración",
    "Your invoices live only on this device/browser until you back them up. Export regularly, and before clearing browser data.":
      "Sus facturas viven solo en este dispositivo/navegador hasta que haga una copia de seguridad. Exporte regularmente y antes de borrar los datos del navegador.",
    "Export backup (JSON)": "Exportar copia (JSON)",
    "Import backup": "Importar copia"
  };

  function norm(s) {
    return s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\s+/g, " ");
  }
  var NDICT = {};
  for (var k in DICT) NDICT[norm(k)] = DICT[k];

  var RX = [
    [/^Invoice (\d+)$/, "Factura $1"],
    [/^Invoice$/, "Factura"],
    [/^Page (\d+) of (\d+)$/, "Página $1 de $2"]
  ];

  function translateString(s) {
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = m[2];
    if (!core) return null;
    var hit = NDICT[norm(core)];
    if (hit === undefined) {
      for (var i = 0; i < RX.length; i++) {
        if (RX[i][0].test(core)) { hit = core.replace(RX[i][0], RX[i][1]); break; }
      }
    }
    if (hit === undefined || hit === core) return null;
    return m[1] + hit + m[3];
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1 };
  function skipElement(el) {
    if (SKIP[el.tagName]) return true;
    var c = el.className;
    if (typeof c === "string" && (c.indexOf("preview-sheet") !== -1 || el.id === "ise-lang-card")) return true;
    return false;
  }

  var ATTRS = ["placeholder", "title", "aria-label"];
  var applying = false;

  function translateTree(root) {
    if (getLang() !== "es") return;
    applying = true;
    try {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          if (n.nodeType === 1) return skipElement(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var n;
      while ((n = walker.nextNode())) {
        var t = translateString(n.nodeValue);
        if (t !== null) n.nodeValue = t;
      }
      var els = root.nodeType === 1 ? [root].concat([].slice.call(root.querySelectorAll("*"))) : [].slice.call(root.querySelectorAll ? root.querySelectorAll("*") : []);
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (skipElement(el)) continue;
        for (var a = 0; a < ATTRS.length; a++) {
          var v = el.getAttribute && el.getAttribute(ATTRS[a]);
          if (v) {
            var tv = translateString(v);
            if (tv !== null) el.setAttribute(ATTRS[a], tv);
          }
        }
        if (el.tagName === "INPUT" && (el.type === "button" || el.type === "submit") && el.value) {
          var bv = translateString(el.value);
          if (bv !== null) el.value = bv;
        }
      }
    } finally {
      applying = false;
    }
  }

  function injectLanguageCard() {
    if (document.getElementById("ise-lang-card")) return;
    var headings = document.querySelectorAll(".card h2");
    var anchor = null;
    for (var i = 0; i < headings.length; i++) {
      var t = headings[i].textContent.trim();
      if (t === "Backup & restore" || t === "Copia de seguridad y restauración") { anchor = headings[i].closest(".card"); break; }
    }
    if (!anchor || !anchor.parentElement) return;
    var es = getLang() === "es";
    var card = document.createElement("div");
    card.className = "card stack";
    card.id = "ise-lang-card";
    var h2 = document.createElement("h2");
    h2.textContent = es ? "Idioma" : "Language";
    var p = document.createElement("p");
    p.className = "hint";
    p.textContent = es
      ? "Cambia el idioma de la interfaz de la aplicación. Los PDF generados y la vista previa de la factura siempre permanecen en inglés."
      : "Changes the language of the app interface. Generated PDFs and the invoice preview always stay in English.";
    var row = document.createElement("div");
    row.className = "btn-row";
    var btn = document.createElement("button");
    btn.className = "primary";
    btn.type = "button";
    btn.textContent = es ? "Switch to English" : "Cambiar a Español";
    btn.addEventListener("click", function () { setLang(es ? "en" : "es"); });
    row.appendChild(btn);
    card.appendChild(h2);
    card.appendChild(p);
    card.appendChild(row);
    anchor.parentElement.insertBefore(card, anchor);
  }

  function run() {
    translateTree(document.body);
    injectLanguageCard();
  }

  var scheduled = false;
  function schedule() {
    if (scheduled || applying) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      if (!applying) run();
    });
  }

  function start() {
    run();
    new MutationObserver(function () { schedule(); }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
