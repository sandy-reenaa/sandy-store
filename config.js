// إعدادات Sandy-Store الخارجية
// النسخة دي بتشتغل فورًا بالتخزين المحلي (localStorage) من غير أي مفاتيح.
// لربط قاعدة بيانات Supabase لاحقًا (عشان البيانات تتزامن بين كل الأجهزة والعملاء):
// 1) اعمل مشروع مجاني على supabase.com
// 2) من Project Settings > API انسخ Project URL و anon public key وحطهم تحت
// 3) كلّم Muse يفعّل طبقة المزامنة في الكود على المفاتيح دي
window.SANDY_CONFIG = {
  supabaseUrl: "",      // مثال: https://xxxx.supabase.co
  supabaseAnonKey: "",  // مفتاح anon العام فقط — أبدًا ما تحطش service_role هنا
};
