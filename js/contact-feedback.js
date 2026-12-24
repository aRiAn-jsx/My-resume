(function () {
  'use strict';

  const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  function normalizeDigits(value) {
    return String(value || '').replace(/[۰-۹٠-٩]/g, function (ch) {
      const pIdx = PERSIAN_DIGITS.indexOf(ch);
      if (pIdx !== -1) return String(pIdx);
      const aIdx = ARABIC_DIGITS.indexOf(ch);
      if (aIdx !== -1) return String(aIdx);
      return ch;
    });
  }

  const CONTACT_LOCALE = {
    en: {
      errName: 'Please enter your name (at least 2 characters).',
      errEmail: 'Please enter a valid email address.',
      errPhone: 'Please enter a valid phone number.',
      errMessage: 'Please enter your project details (at least 5 characters).',
      sending: 'Sending...',
      send: 'Send Message',
      replyNamed: function (n) { return 'Thank you, ' + n + '! Your message has been sent.'; },
      replyDefault: 'Your message has been sent successfully!',
      replyDesc: 'Your inquiry is logged. I will reply via email or phone shortly.',
      toastSaved: function (c) { return 'Message received — Reference ' + c; },
      formTitleErr: 'Please complete the required fields',
      formMultiErr: function (cnt) { return cnt + ' fields need your attention.'; },
      toastInvalid: 'Some required fields are incomplete or invalid.',
      invalidTitle: 'Invalid input details',
      invalidFallback: 'Please fix the highlighted fields and submit again.',
      toastFix: 'Please fix the form errors.',
      serverErrTitle: 'Server communication error',
      serverErrFallback: 'Could not submit right now. Your message is preserved—please retry.',
      toastFail: 'Message could not be sent. Please try again.',
      netErrTitle: 'Connection failed',
      netErrDesc: 'Check your internet connection and click Try again. Your message is preserved.',
      toastNet: 'Connection lost. Please try again.',
      copied: 'Copied!',
      copyBtn: 'Copy reference code',
      toastCopied: function (c) { return 'Reference code ' + c + ' copied.'; },
      toastCopyErr: 'Unable to auto-copy; please note your reference code.',
    },
    fa: {
      errName: 'لطفاً نام خود را وارد کنید (حداقل ۲ کاراکتر).',
      errEmail: 'لطفاً یک آدرس ایمیل معتبر وارد کنید.',
      errPhone: 'لطفاً یک شماره تلفن معتبر وارد کنید.',
      errMessage: 'لطفاً توضیحات پروژه یا پیام خود را وارد کنید (حداقل ۵ کاراکتر).',
      sending: 'در حال ارسال...',
      send: 'ارسال پیام',
      replyNamed: function (n) { return 'ممنون ' + n + '، پیامت با موفقیت ارسال شد!'; },
      replyDefault: 'پیام شما با موفقیت ارسال شد!',
      replyDesc: 'درخواست شما ثبت شد و در اولین فرصت از طریق ایمیل یا شماره تماس به شما پاسخ می‌دهم.',
      toastSaved: function (c) { return 'پیام شما با کد پیگیری ' + c + ' ثبت شد.'; },
      formTitleErr: 'لطفاً اطلاعات فرم را تکمیل کنید',
      formMultiErr: function (cnt) { return 'تعداد ' + cnt + ' فیلد نیاز به بررسی و اصلاح دارد.'; },
      toastInvalid: 'برخی فیلدهای ضروری فرم ناقص یا نامعتبر هستند.',
      invalidTitle: 'اطلاعات واردشده معتبر نیست',
      invalidFallback: 'لطفاً فیلدهای مشخص‌شده را اصلاح کنید و دوباره ارسال نمایید.',
      toastFix: 'لطفاً خطاهای فرم را برطرف کنید.',
      serverErrTitle: 'خطا در ارتباط با سرور',
      serverErrFallback: 'در ثبت پیام مشکلی پیش آمد. اطلاعات شما حفظ شده است؛ می‌توانید دوباره تلاش کنید.',
      toastFail: 'ارسال پیام ناموفق بود. دوباره تلاش کنید.',
      netErrTitle: 'اتصال به سرور برقرار نشد',
      netErrDesc: 'لطفاً اتصال اینترنت خود را بررسی کنید و روی «تلاش مجدد» بزنید. متن پیام شما حفظ شده است.',
      toastNet: 'اتصال برقرار نشد. لطفاً دوباره تلاش کنید.',
      copied: 'کپی شد!',
      copyBtn: 'کپی کد پیگیری',
      toastCopied: function (c) { return 'کد پیگیری ' + c + ' کپی شد.'; },
      toastCopyErr: 'امکان کپی خودکار نبود؛ کد را دستی یادداشت کنید.',
    },
  };

  function getMsg() {
    return document.documentElement.lang === 'fa' ? CONTACT_LOCALE.fa : CONTACT_LOCALE.en;
  }

  function validateFormFields(values) {
    const t = getMsg();
    const fieldErrors = {};
    const name = String(values.Name || '').trim();
    const email = String(values['E-mail'] || '').trim();
    const phone = String(values.Phone || '').trim();
    const message = String(values.Message || '').trim();

    if (!name || name.length < 2) {
      fieldErrors.Name = t.errName;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors['E-mail'] = t.errEmail;
    }

    const phoneDigits = normalizeDigits(phone).replace(/\D/g, '');
    if (!phone || phoneDigits.length < 7 || phoneDigits.length > 15) {
      fieldErrors.Phone = t.errPhone;
    }

    if (!message || message.length < 5) {
      fieldErrors.Message = t.errMessage;
    }

    return fieldErrors;
  }

  function initContactFeedback() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const replyCard = document.getElementById('form-reply');
    const replyTitle = document.getElementById('reply-title');
    const replyText = document.getElementById('reply-text');
    const replyRefCode = document.getElementById('reply-ref-code');
    const replyEmail = document.getElementById('reply-email');
    const sendAnotherBtn = document.getElementById('send-another-btn');
    const copyRefBtn = document.getElementById('copy-ref-btn');

    const errorBanner = document.getElementById('form-error-banner');
    const errorTitle = document.getElementById('form-error-title');
    const errorText = document.getElementById('form-error-text');
    const retryBtn = document.getElementById('form-retry-btn');
    const errorCloseBtn = document.getElementById('form-error-close');
    const submitBtn = document.getElementById('contact-submit-btn');

    const toast = document.getElementById('form-toast');
    const toastIcon = document.getElementById('form-toast-icon');
    const toastText = document.getElementById('form-toast-text');
    const toastCloseBtn = document.getElementById('form-toast-close');

    let isSubmitting = false;
    let toastTimer = null;
    let copyResetTimer = null;
    let currentRefCode = '';

    function showToast(type, message) {
      if (!toast || !toastText || !toastIcon) return;
      clearTimeout(toastTimer);
      toast.classList.remove('contact-toast--success', 'contact-toast--error', 'is-visible');
      toast.classList.add(type === 'error' ? 'contact-toast--error' : 'contact-toast--success');
      toastIcon.className =
        type === 'error'
          ? 'contact-toast__icon ph-bold ph-warning-circle'
          : 'contact-toast__icon ph-bold ph-check-circle';
      toastText.textContent = message;
      toast.setAttribute('aria-hidden', 'false');
      // Force reflow so repeat toasts re-animate smoothly
      void toast.offsetWidth;
      toast.classList.add('is-visible');
      toastTimer = setTimeout(hideToast, 4500);
    }

    function hideToast() {
      if (!toast) return;
      clearTimeout(toastTimer);
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }

    function setFieldError(fieldName, message) {
      const input = form.querySelector('[name="' + fieldName + '"]');
      const errorEl = form.querySelector('[data-error-for="' + fieldName + '"]');
      if (input) {
        if (message) {
          input.classList.add('is-invalid');
          input.setAttribute('aria-invalid', 'true');
        } else {
          input.classList.remove('is-invalid');
          input.removeAttribute('aria-invalid');
        }
      }
      if (errorEl) {
        errorEl.textContent = message || '';
        errorEl.classList.toggle('is-visible', Boolean(message));
      }
    }

    function clearAllFieldErrors() {
      ['Name', 'E-mail', 'Phone', 'Message'].forEach(function (fieldName) {
        setFieldError(fieldName, '');
      });
    }

    function showErrorBanner(title, description, allowRetry) {
      if (!errorBanner) return;
      errorTitle.textContent = title;
      errorText.textContent = description;
      if (retryBtn) {
        retryBtn.hidden = !allowRetry;
      }
      errorBanner.hidden = false;
      requestAnimationFrame(function () {
        errorBanner.classList.add('is-visible');
      });
    }

    function hideErrorBanner() {
      if (!errorBanner) return;
      errorBanner.classList.remove('is-visible');
      errorBanner.hidden = true;
    }

    function setLoading(loading) {
      const t = getMsg();
      isSubmitting = loading;
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.classList.toggle('is-loading', loading);
      submitBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
      const caption = submitBtn.querySelector('.btn-caption');
      const icon = submitBtn.querySelector('i');
      if (caption) {
        caption.textContent = loading ? t.sending : t.send;
      }
      if (icon) {
        icon.className = loading
          ? 'ph-bold ph-spinner-gap form-spinner'
          : 'ph-bold ph-paper-plane-tilt';
      }
    }

    function showSuccessCard(data) {
      const t = getMsg();
      const senderName = data && data.senderName ? String(data.senderName).trim() : '';
      const senderEmail = data && data.senderEmail ? String(data.senderEmail).trim() : '';
      currentRefCode = data && data.refCode ? String(data.refCode) : 'MRJ-1000';

      if (replyTitle) {
        replyTitle.textContent = senderName
          ? t.replyNamed(senderName)
          : t.replyDefault;
      }
      if (replyText) {
        replyText.textContent = t.replyDesc;
      }
      if (replyRefCode) {
        replyRefCode.textContent = currentRefCode;
      }
      if (replyEmail) {
        replyEmail.textContent = senderEmail || 'arianjswan@gmail.com';
      }

      hideErrorBanner();
      clearAllFieldErrors();
      form.classList.add('is-hidden');
      form.setAttribute('aria-hidden', 'true');

      if (replyCard) {
        replyCard.classList.add('is-visible');
        replyCard.setAttribute('aria-hidden', 'false');
      }

      showToast('success', t.toastSaved(currentRefCode));
    }

    function returnToForm() {
      form.reset();
      clearAllFieldErrors();
      hideErrorBanner();

      if (replyCard) {
        replyCard.classList.remove('is-visible');
        replyCard.setAttribute('aria-hidden', 'true');
      }
      form.classList.remove('is-hidden');
      form.removeAttribute('aria-hidden');

      const nameInput = form.querySelector('[name="Name"]');
      if (nameInput) {
        setTimeout(function () {
          nameInput.focus();
        }, 180);
      }
    }

    function collectFormData() {
      const formData = new FormData(form);
      const values = {};
      formData.forEach(function (val, key) {
        values[key] = typeof val === 'string' ? val : '';
      });
      return values;
    }

    function applyFieldErrors(fieldErrors) {
      let firstInvalidInput = null;
      ['Name', 'E-mail', 'Phone', 'Message'].forEach(function (fieldName) {
        const msg = fieldErrors[fieldName] || '';
        setFieldError(fieldName, msg);
        if (msg && !firstInvalidInput) {
          firstInvalidInput = form.querySelector('[name="' + fieldName + '"]');
        }
      });
      return firstInvalidInput;
    }

    async function submitContactForm() {
      if (isSubmitting) return;

      const t = getMsg();
      const values = collectFormData();
      const clientErrors = validateFormFields(values);
      const errorCount = Object.keys(clientErrors).length;

      if (errorCount > 0) {
        const firstInvalid = applyFieldErrors(clientErrors);
        showErrorBanner(
          t.formTitleErr,
          errorCount === 1
            ? Object.values(clientErrors)[0]
            : t.formMultiErr(errorCount),
          false
        );
        showToast('error', t.toastInvalid);
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      clearAllFieldErrors();
      hideErrorBanner();
      setLoading(true);

      try {
        const body = new URLSearchParams(values);
        const response = await fetch('mail.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            Accept: 'application/json',
          },
          body: body.toString(),
        });

        let data = null;
        try {
          data = await response.json();
        } catch (_parseErr) {
          data = null;
        }

        if (!response.ok) {
          if (response.status === 400 && data && data.fieldErrors) {
            const firstInvalid = applyFieldErrors(data.fieldErrors);
            showErrorBanner(
              t.invalidTitle,
              data.message || t.invalidFallback,
              false
            );
            showToast('error', t.toastFix);
            if (firstInvalid) {
              firstInvalid.focus();
            }
            return;
          }

          showErrorBanner(
            t.serverErrTitle,
            (data && data.message) || t.serverErrFallback,
            true
          );
          showToast('error', t.toastFail);
          return;
        }

        showSuccessCard(
          data || {
            senderName: values.Name,
            senderEmail: values['E-mail'],
            refCode: 'MRJ-1000',
          }
        );
      } catch (_networkErr) {
        showErrorBanner(t.netErrTitle, t.netErrDesc, true);
        showToast('error', t.toastNet);
      } finally {
        setLoading(false);
      }
    }

    // Clear field errors live as the user corrects input
    ['Name', 'E-mail', 'Phone', 'Message'].forEach(function (fieldName) {
      const input = form.querySelector('[name="' + fieldName + '"]');
      if (!input) return;
      input.addEventListener('input', function () {
        if (input.classList.contains('is-invalid')) {
          const currentValues = collectFormData();
          const currentErrors = validateFormFields(currentValues);
          if (!currentErrors[fieldName]) {
            setFieldError(fieldName, '');
            if (Object.keys(currentErrors).length === 0) {
              hideErrorBanner();
            }
          }
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      submitContactForm();
    });

    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        submitContactForm();
      });
    }

    if (errorCloseBtn) {
      errorCloseBtn.addEventListener('click', function () {
        hideErrorBanner();
      });
    }

    if (sendAnotherBtn) {
      sendAnotherBtn.addEventListener('click', function () {
        returnToForm();
      });
    }

    if (copyRefBtn) {
      copyRefBtn.addEventListener('click', async function () {
        if (!currentRefCode) return;
        let copied = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(currentRefCode);
            copied = true;
          }
        } catch (_err) {
          copied = false;
        }

        if (!copied) {
          const tempInput = document.createElement('input');
          tempInput.value = currentRefCode;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            copied = document.execCommand('copy');
          } catch (_err2) {
            copied = false;
          }
          document.body.removeChild(tempInput);
        }

        const t = getMsg();
        const caption = copyRefBtn.querySelector('.btn-caption');
        const icon = copyRefBtn.querySelector('i');
        clearTimeout(copyResetTimer);

        if (copied) {
          if (caption) caption.textContent = t.copied;
          if (icon) icon.className = 'ph-bold ph-check';
          copyRefBtn.classList.add('is-copied');
          showToast('success', t.toastCopied(currentRefCode));
        } else {
          showToast('error', t.toastCopyErr);
        }

        copyResetTimer = setTimeout(function () {
          if (caption) caption.textContent = getMsg().copyBtn;
          if (icon) icon.className = 'ph-bold ph-copy';
          copyRefBtn.classList.remove('is-copied');
        }, 2500);
      });
    }

    if (toastCloseBtn) {
      toastCloseBtn.addEventListener('click', hideToast);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactFeedback);
  } else {
    initContactFeedback();
  }
})();
