// ===========================================
// وظيفة التحويل الأساسية (يتم استدعاؤها من HTML)
// ===========================================
function convertTemp(unit) {
    const celsiusInput = document.getElementById('celsius');
    const fahrenheitInput = document.getElementById('fahrenheit');
    const kelvinInput = document.getElementById('kelvin');

    let c = parseFloat(celsiusInput.value);
    let f = parseFloat(fahrenheitInput.value);
    let k = parseFloat(kelvinInput.value);

    // التحقق والتنفيذ حسب الوحدة المدخلة
    if (unit === 'celsius' && !isNaN(c)) {
        f = (c * 9/5) + 32;
        k = c + 273.15;
    } else if (unit === 'fahrenheit' && !isNaN(f)) {
        c = (f - 32) * 5/9;
        k = c + 273.15;
    } else if (unit === 'kelvin' && !isNaN(k)) {
        c = k - 273.15;
        f = (c * 9/5) + 32;
    } else {
        // إذا كان الحقل فارغاً أو غير رقمي، يتم مسح البقية
        if (unit === 'celsius') fahrenheitInput.value = kelvinInput.value = '';
        else if (unit === 'fahrenheit') celsiusInput.value = kelvinInput.value = '';
        else if (unit === 'kelvin') celsiusInput.value = fahrenheitInput.value = '';
        return;
    }
    
    // تحديث الحقول الأخرى بقيم دقيقة (لعدد عشري واحد)
    if (unit !== 'celsius') celsiusInput.value = c.toFixed(1);
    if (unit !== 'fahrenheit') fahrenheitInput.value = f.toFixed(1);
    if (unit !== 'kelvin') kelvinInput.value = k.toFixed(1);
}

// ===========================================
// التفاعلات الجديدة (مسح الحقول والإظهار/الإخفاء)
// ===========================================
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. وظيفة مسح جميع الحقول (Clear Button)
    const clearButton = document.getElementById('clear-btn');
    function clearFields() {
        document.getElementById('celsius').value = '';
        document.getElementById('fahrenheit').value = '';
        document.getElementById('kelvin').value = '';
    }

    if (clearButton) {
        clearButton.addEventListener('click', clearFields);
    }
    
    // 2. وظيفة الإظهار والإخفاء (Toggle Button)
    const toggleButton = document.getElementById('toggle-btn');
    const converterContainer = document.getElementById('converter-container');

    // وظيفة للتبديل بين إظهار المحول وإخفائه
    function toggleConverter() {
        // إضافة أو إزالة الكلاس 'show' الذي يتحكم في ظهور العنصر عبر CSS
        converterContainer.classList.toggle('show');

        // تحديث نص الزر
        if (converterContainer.classList.contains('show')) {
            toggleButton.textContent = 'إخفاء المحول';
        } else {
            toggleButton.textContent = 'إظهار المحول';
        }
    }

    if (toggleButton) {
        toggleButton.addEventListener('click', toggleConverter);
        // عند تحميل الصفحة، تأكد من ظهوره أولاً
        converterContainer.classList.add('show'); 
    }
});
