// Compatibilidad para plugins antiguos con jQuery 4+ (summernote, jQuery UI, etc.)
(function ($) {
  $.now        = $.now        || Date.now;
  $.unique     = $.unique     || $.uniqueSort;
  $.isFunction = $.isFunction || function (x) { return typeof x === "function"; };
  $.isArray    = $.isArray    || Array.isArray;
  $.trim       = $.trim       || function (s) { return s == null ? "" : String(s).trim(); };
  $.parseJSON  = $.parseJSON  || JSON.parse;
  $.isNumeric  = $.isNumeric  || function (x) {
    var t = typeof x;
    return (t === "number" || t === "string") && !isNaN(x - parseFloat(x));
  };
  $.isWindow   = $.isWindow   || function (o) { return o != null && o === o.window; };
  $.nodeName   = $.nodeName   || function (el, name) {
    return el.nodeName && el.nodeName.toLowerCase() === name.toLowerCase();
  };
  $.camelCase  = $.camelCase  || function (s) {
    return String(s)
      .replace(/^-ms-/, "ms-")
      .replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
  };
  $.type       = $.type       || function (o) {
    if (o == null) return o + "";
    var t = Object.prototype.toString.call(o).slice(8, -1).toLowerCase();
    return (typeof o === "object" || typeof o === "function") ? t : typeof o;
  };
})(jQuery);