// تشغيل البوت الأول
try {
    require('./NOVA Partnerships/index.js');
    console.log('✅ تم تشغيل البوت الأول بنجاح');
} catch (error) {
    console.error('❌ خطأ في تشغيل البوت الأول:', error);
}

// تشغيل البوت الثاني
try {
    require('./NOVA Reports/index.js');
    console.log('✅ تم تشغيل البوت الثاني بنجاح');
} catch (error) {
    console.error('❌ خطأ في تشغيل البوت الثاني:', error);
}

// تشغيل البوت الثالث
try {
    require('./NOVA Security/index.js');
    console.log('✅ تم تشغيل البوت الثالث بنجاح');
} catch (error) {
    console.error('❌ خطأ في تشغيل البوت الثالث:', error);
}

// تشغيل البوت الرابع
try {
    require('./NOVA Verification/index.js');
    console.log('✅ تم تشغيل البوت الرابع بنجاح');
} catch (error) {
    console.error('❌ خطأ في تشغيل البوت الرابع:', error);
}

// تشغيل البوت الخامس
try {
    require('./NOVA Welcome/index.js');
    console.log('✅ تم تشغيل البوت الخامس بنجاح');
} catch (error) {
    console.error('❌ خطأ في تشغيل البوت الخامس:', error);
}
