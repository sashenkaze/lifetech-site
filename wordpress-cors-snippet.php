<?php
/**
 * ============================================================
 * CORS FIX FOR WORDPRESS (HEADLESS CMS)
 * ============================================================
 * 
 * CARA PAKAI:
 * 1. Buka WordPress Admin → Appearance → Theme File Editor
 * 2. Pilih file functions.php dari theme aktif (biasanya theme anak / child theme)
 * 3. Paste seluruh kode di bawah ini di AKHIR file functions.php
 * 4. Klik "Update File"
 * 
 * Atau jika tidak bisa akses Theme Editor, install plugin gratis:
 * - "WP CORS" atau "Allow CORS"
 * 
 * Kode ini mengizinkan semua origin (*) untuk mengakses REST API.
 * Ganti '*' dengan domain spesifik jika ingin lebih ketat.
 * ============================================================
 */

// Allow CORS for WordPress REST API
add_action('rest_api_init', function () {
    // Hapus header bawaan yang memblokir
    remove_action('rest_pre_serve_request', 'rest_send_cors_headers');

    // Tambahkan header CORS yang diizinkan
    add_action('rest_pre_serve_request', function () {
        // Allow semua origin (bisa diganti dengan domain spesifik)
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
        header('Access-Control-Allow-Headers: Authorization, Content-Type, X-WP-Nonce, X-Requested-With');
        header('Access-Control-Expose-Headers: Link, X-WP-Total, X-WP-TotalPages');
        header('Access-Control-Max-Age: 86400');
    });
}, 15);

// Handle preflight OPTIONS request
add_action('init', function () {
    if (isset($_SERVER['HTTP_ORIGIN']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
        header('Access-Control-Allow-Headers: Authorization, Content-Type, X-WP-Nonce, X-Requested-With');
        header('Access-Control-Max-Age: 86400');
        status_header(204);
        exit;
    }
});

// Ambil nilai dari .env VITE_WP_BASE tanpa double slash
// Pastikan .env tidak memiliki // di URL

// ============================================================
// END OF CORS FIX
// ============================================================