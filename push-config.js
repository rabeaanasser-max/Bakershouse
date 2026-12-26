/* إعدادات الإشعارات — التطبيق بيقرأ الملف ده.
   ممنوع تحط أي مفتاح سري هنا: الريبو عام وأي حد يقدر يقرأ الملف.
   المفتاح السري (REST API Key) مكانه الوحيد جوه Cloudflare Worker. */
(function(){
 var base=location.pathname.replace(/[^/]*$/,'')||'/';
 window.PUSH_CFG={
  appId:'026a6e66-9f51-4a6f-b3dd-41712a5f5503',
  safariWebId:'web.onesignal.auto.2358eea7-3e97-4fb7-b492-b25c712616ac',
  worker:'https://bakery-push.rabeaanasser.workers.dev',
  swPath:base+'push/onesignal/OneSignalSDKWorker.js',
  swScope:base+'push/onesignal/'
 };
})();
