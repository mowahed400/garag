<?php

// Only the rules the auth screens use; other keys fall back to English.
return [
    'email' => 'يجب أن يكون :attribute عنوان بريد إلكتروني صالحاً.',
    'required' => 'حقل :attribute مطلوب.',
    'string' => 'يجب أن يكون :attribute نصاً.',
    'in' => 'قيمة :attribute غير صالحة.',

    'attributes' => [
        'email' => 'البريد الإلكتروني',
        'password' => 'كلمة المرور',
        'code' => 'رمز التحقق',
        'recovery_code' => 'رمز الاسترداد',
        'locale' => 'اللغة',
    ],
];
