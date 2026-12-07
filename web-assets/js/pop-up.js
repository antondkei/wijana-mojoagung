/* =====================================
   WIMO PROMOTIONAL POPUP
   CONFIGURATION
===================================== */

(function () {

    'use strict';

    const CONFIG = {

        // Campaign identity
        campaignId: 'spmb-2027',

        // Enable / disable popup
        enabled: true,

        // Delay before showing (milliseconds)
        delay: 7000,

        // Frequency (days)
        frequency: 1,

        // CTA destination
        ctaUrl: 'https://wijanamojoagung.sch.id/daftar',

        // Campaign period
        // Leave empty for unlimited dates
        startDate: '',
        endDate: ''

    };


    /* =====================================
       ELEMENTS
    ===================================== */

    const overlay = document.getElementById(
        'wimo-popup-overlay'
    );

    if (!overlay) return;

    const popup = document.getElementById(
        'wimo-popup'
    );

    const closeButton = overlay.querySelector(
        '.wimo-popup-close'
    );

    const ctaButton = overlay.querySelector(
        '.wimo-popup-cta'
    );


    if (!popup || !closeButton || !ctaButton) return;


    /* =====================================
       CONFIGURATION
    ===================================== */

    const STORAGE_KEY =
        'wimo_popup_' + CONFIG.campaignId;

    const FREQUENCY_MS =
        CONFIG.frequency * 24 * 60 * 60 * 1000;


    /* =====================================
       DATE VALIDATION
    ===================================== */

    function getLocalDate(value, endOfDay) {

        if (!value) return null;

        const parts = value.split('-').map(Number);

        if (parts.length !== 3 || parts.some(
            number => !Number.isFinite(number)
        )) {
            return null;
        }

        const [year, month, day] = parts;

        const date = new Date(
            year,
            month - 1,
            day,
            endOfDay ? 23 : 0,
            endOfDay ? 59 : 0,
            endOfDay ? 59 : 0,
            endOfDay ? 999 : 0
        );

        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day
        ) {
            return null;
        }

        return date;
    }


    function isCampaignActive() {

        const now = Date.now();

        const start = getLocalDate(
            CONFIG.startDate,
            false
        );

        const end = getLocalDate(
            CONFIG.endDate,
            true
        );

        if (CONFIG.startDate && !start) return false;
        if (CONFIG.endDate && !end) return false;

        if (start && now < start.getTime()) {
            return false;
        }

        if (end && now > end.getTime()) {
            return false;
        }

        return true;
    }


    /* =====================================
       STORAGE
    ===================================== */

    function getLastShown() {

        try {

            return Number(
                localStorage.getItem(STORAGE_KEY)
            ) || 0;

        } catch (error) {

            return 0;

        }

    }


    function setLastShown() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                String(Date.now())
            );

        } catch (error) {

            // Continue without persistent storage

        }

    }


    function canShowPopup() {

        const lastShown = getLastShown();

        if (!lastShown) return true;

        return Date.now() - lastShown >= FREQUENCY_MS;

    }


    /* =====================================
       SCROLL LOCK
    ===================================== */

    let previousBodyOverflow = '';

    function lockScroll() {

        previousBodyOverflow =
            document.body.style.overflow;

        document.body.style.overflow = 'hidden';

    }


    function unlockScroll() {

        document.body.style.overflow =
            previousBodyOverflow;

    }


    /* =====================================
       SHOW POPUP
    ===================================== */

    let isOpen = false;
    let previousFocus = null;

    function showPopup() {

        if (isOpen) return;

        isOpen = true;

        previousFocus = document.activeElement;

        overlay.classList.add('is-active');

        overlay.setAttribute(
            'aria-hidden',
            'false'
        );

        lockScroll();

        setLastShown();

        closeButton.focus();

    }


    /* =====================================
       CLOSE POPUP
    ===================================== */

    function closePopup() {

        if (!isOpen) return;

        isOpen = false;

        overlay.classList.remove('is-active');

        overlay.setAttribute(
            'aria-hidden',
            'true'
        );

        unlockScroll();

        if (
            previousFocus &&
            typeof previousFocus.focus === 'function'
        ) {
            previousFocus.focus();
        }

    }


    /* =====================================
       EVENT LISTENERS
    ===================================== */

    // Close button
    closeButton.addEventListener(
        'click',
        closePopup
    );


    // Click outside popup
    overlay.addEventListener(
        'click',
        function (event) {

            if (event.target === overlay) {
                closePopup();
            }

        }
    );


    // ESC key
    document.addEventListener(
        'keydown',
        function (event) {

            if (
                event.key === 'Escape' &&
                isOpen
            ) {
                closePopup();
            }

        }
    );


    // CTA destination
    ctaButton.href = CONFIG.ctaUrl;


    /* =====================================
       INITIALIZATION
    ===================================== */

    function init() {

        if (!CONFIG.enabled) return;

        if (!isCampaignActive()) return;

        if (!canShowPopup()) return;

        window.setTimeout(function () {

            // Check campaign status again
            if (
                CONFIG.enabled &&
                isCampaignActive() &&
                canShowPopup()
            ) {
                showPopup();
            }

        }, CONFIG.delay);

    }


    // Start
    init();

})();