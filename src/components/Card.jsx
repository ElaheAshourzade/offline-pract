import React from 'react';

function Card(){
  return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-x1 shadow-md">
        <h2 className="text-lg font-bold mb-2">
          اولین تمرین
        </h2>
         <p className="text-gray-600">
          اولین پاراگراف
         </p> 
         <button className="bg-blue-800 text-lg text-blue-200 px-6 py-2 mt-2 rounded-lg font-semibold
         transition duration-300 transform  hover:bg-blue-900 hover:gb-blue-300 hover:scale-105">
          اولین دکمه       
         </button>
      </div>
    </div>
  )
}


export default Card;

  
// min-h-screen        { min-height: 100vh; }              /* حداقل ارتفاع صفحه */
// flex                { display: flex; }                  /* فعال‌سازی فلکس‌باکس */
// items-center        { align-items: center; }            /* وسط‌چین عمودی */
// justify-center      { justify-content: center; }        /* وسط‌چین افقی */
// bg-gray-100         { background-color: #f3f4f6; }      /* پس‌زمینه خاکستری روشن */
// bg-white            { background-color: #ffffff; }      /* پس‌زمینه سفید */
// p-6                 { padding: 1.5rem; }                /* فاصله داخلی */
// rounded-xl          { border-radius: 0.75rem; }         /* گوشه‌های گرد */
// shadow-md           { box-shadow: 0 4px 6px rgba(0,0,0,0.1); } /* سایه متوسط */
// text-lg             { font-size: 1.125rem; }            /* اندازه متن بزرگ */
// font-bold           { font-weight: 700; }               /* بولد */
// mb-2                { margin-bottom: 0.5rem; }          /* فاصله پایین */
// text-gray-600       { color: #4b5563; }                 /* رنگ متن خاکستری */



// bg-white            { background-color: #ffffff; }                /* پس‌زمینه سفید */
// p-6                 { padding: 1.5rem; }                          /* فاصله داخلی کارت */
// rounded-xl          { border-radius: 0.75rem; }                   /* گوشه‌های گرد کارت */
// shadow-md           { box-shadow: 0 4px 6px rgba(0,0,0,0.1); }    /* سایه کارت */
// flex                { display: flex; }                             /* فعال‌سازی فلکس‌باکس */
// flex-col            { flex-direction: column; }                   /* چیدمان عمودی */
// items-center        { align-items: center; }                       /* وسط‌چین افقی آیتم‌ها */
// gap-4               { gap: 1rem; }                                 /* فاصله بین آیتم‌ها */

// text-lg             { font-size: 1.125rem; }                       /* اندازه متن بزرگ */
// font-bold           { font-weight: 700; }                           /* بولد */
// text-gray-600       { color: #4b5563; }                             /* رنگ متن خاکستری */
// text-center         { text-align: center; }                         /* وسط‌چین متن */

// bg-blue-800         { background-color: #1e40af; }                  /* پس‌زمینه دکمه */
// text-blue-200       { color: #bfdbfe; }                              /* متن دکمه */
// px-6                { padding-left: 1.5rem; padding-right: 1.5rem; } /* فاصله داخلی افقی دکمه */
// py-2                { padding-top: 0.5rem; padding-bottom: 0.5rem; } /* فاصله داخلی عمودی دکمه */
// rounded-lg          { border-radius: 0.5rem; }                       /* گوشه‌های گرد دکمه */
// font-semibold       { font-weight: 600; }                             /* ضخامت متن متوسط */

// transition          { transition-property: all; transition-timing-function: ease-in-out; } /* فعال‌سازی انیمیشن */
// duration-300        { transition-duration: 300ms; }                 /* زمان انیمیشن */
// transform           { transform: initial; }                          /* فعال‌سازی transform */
// hover:bg-blue-900   { background-color: #1e3a8a; }                  /* پس‌زمینه تیره‌تر هنگام هاور */
// hover:text-blue-100 { color: #f0f9ff; }                              /* متن روشن‌تر هنگام هاور */
// hover:scale-105     { transform: scale(1.05); }                      /* کمی بزرگ‌تر شدن هنگام هاور */
